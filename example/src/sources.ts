export interface ImageSource {
  key: string;
  label: string;
  description: string;
  uri: string;
  headers?: Record<string, string>;
}

// Landscape_<n>.jpg carries EXIF orientation <n>, https://github.com/recurser/exif-orientation-examples (MIT)
const EXIF_SAMPLES_BASE_URL =
  'https://raw.githubusercontent.com/recurser/exif-orientation-examples/master';

export const EXIF_ORIENTATION_SOURCES: ImageSource[] = Array.from(
  { length: 8 },
  (_, i) => {
    const orientation = i + 1;
    return {
      key: `exif-${orientation}`,
      label: String(orientation),
      description: `EXIF orientation ${orientation} (Landscape_${orientation}.jpg): the digit and the top/left/right/bottom labels should read correctly in the crop`,
      uri: `${EXIF_SAMPLES_BASE_URL}/Landscape_${orientation}.jpg`,
    };
  }
);

export const PRESET_SOURCES: ImageSource[] = [
  {
    key: 'remote',
    label: 'Remote',
    description: 'HTTPS image, downloaded by the native module',
    uri: 'https://picsum.photos/seed/image-editor/1200/900',
  },
  {
    key: 'headers',
    label: 'Headers',
    description: 'Remote image requested with custom HTTP headers',
    uri: 'https://picsum.photos/seed/image-editor-headers/1000/1000',
    headers: {
      'Accept': 'image/*',
      'X-Requested-With': 'image-editor-example',
    },
  },
  {
    key: 'large',
    label: 'Large 4K',
    description: '4000×3000 image to exercise memory-efficient decoding',
    uri: 'https://picsum.photos/seed/image-editor-large/4000/3000',
  },
  {
    key: 'portrait',
    label: 'Portrait',
    description: 'Tall image to check offsets on the vertical axis',
    uri: 'https://picsum.photos/seed/image-editor-portrait/900/1600',
  },
];

export const INVALID_IMAGE_URI =
  'https://picsum.photos/this-image-does-not-exist.jpg';

export function randomImageUri() {
  const seed = Math.random().toString(36).slice(2, 10);
  return `https://picsum.photos/seed/${seed}/1200/800`;
}
