import type { CropResult, CropResultFor, ImageCropData } from './types.ts';

const ERROR_PREFIX = 'ImageEditor: ';

function drawImage(
  img: HTMLImageElement | ImageBitmap,
  { offset, size, displaySize }: ImageCropData
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');

  if (!context) {
    throw new Error(ERROR_PREFIX + 'Failed to get canvas context');
  }

  const sx = offset.x,
    sy = offset.y,
    sWidth = size.width,
    sHeight = size.height,
    dx = 0,
    dy = 0,
    dWidth = displaySize?.width ?? sWidth,
    dHeight = displaySize?.height ?? sHeight;

  canvas.width = dWidth;
  canvas.height = dHeight;

  context.drawImage(img, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight);

  return canvas;
}

function fetchImage(
  imgSrc: string,
  headers: ImageCropData['headers']
): Promise<HTMLImageElement | ImageBitmap> {
  if (headers) {
    return fetch(imgSrc, {
      method: 'GET',
      headers: new Headers(headers),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(
            ERROR_PREFIX +
              'Failed to fetch the image: ' +
              imgSrc +
              '. Request failed with status: ' +
              response.status
          );
        }
        return response.blob();
      })
      .then((blob) => createImageBitmap(blob));
  }

  return new Promise<HTMLImageElement>((resolve, reject) => {
    const onceOptions = { once: true };
    const img = new Image();

    function onImageError(event: ErrorEvent) {
      reject(event);
    }

    function onLoad() {
      resolve(img);
    }

    img.addEventListener('error', onImageError, onceOptions);
    img.addEventListener('load', onLoad, onceOptions);
    img.crossOrigin = 'anonymous';
    img.src = imgSrc;
  });
}

const DEFAULT_COMPRESSION_QUALITY = 0.9;

class ImageEditor {
  // Signature shared with the native entry point via `CropImageFunction`
  // (asserted in `src/__typetests__/index.ts`); `includeBase64` decides
  // whether `base64` is part of the result.
  static cropImage<B extends boolean = false>(
    imgSrc: string,
    cropData: Omit<ImageCropData, 'includeBase64'> & { includeBase64?: B }
  ): Promise<CropResultFor<B>> {
    return fetchImage(imgSrc, cropData.headers).then(
      function onfulfilledImgToCanvas(image) {
        const ext = cropData.format ?? 'jpeg';
        const type = `image/${ext}`;
        const quality = cropData.quality ?? DEFAULT_COMPRESSION_QUALITY;
        const canvas = drawImage(image, cropData);

        return new Promise<Blob | null>(function onfulfilledCanvasToBlob(
          resolve
        ) {
          canvas.toBlob(resolve, type, quality);
        }).then((blob) => {
          if (!blob) {
            throw new Error('Image cannot be created from canvas');
          }

          let _path: string;
          let _dataUri: string | undefined;

          // `canvas.toDataURL()` is expensive, so build the data URI only
          // when `uri` or `base64` is actually read.
          function getDataUri() {
            if (_dataUri === undefined) {
              _dataUri = canvas.toDataURL(type, quality);
            }
            return _dataUri;
          }

          const result: CropResult = {
            width: canvas.width,
            height: canvas.height,
            name: 'ReactNative_cropped_image.' + ext,
            type: ('image/' + ext) as CropResult['type'],
            size: blob.size,
            // Lazy getters to avoid unnecessary memory usage
            get path() {
              if (!_path) {
                _path = URL.createObjectURL(blob);
              }
              return _path;
            },
            // Unlike iOS/Android, the web has no file to point at, so `uri`
            // is the data URI (see README) — usable directly as an `Image`
            // `source`. `base64` stays the bare payload, as on the other
            // platforms.
            get uri() {
              return getDataUri();
            },
          };

          if (cropData.includeBase64) {
            Object.defineProperty(result, 'base64', {
              get() {
                // strip the `data:image/xxx;base64,` prefix (to align with
                // iOS/Android platform behavior)
                return getDataUri().split(',')[1] ?? '';
              },
              enumerable: true,
            });
          }

          return result as CropResultFor<B>;
        });
      }
    );
  }
}

export type {
  CropResultFor,
  ImageCropData,
  CropResult,
  CropImageFunction,
} from './types.ts';

export default ImageEditor;
