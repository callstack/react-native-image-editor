/* eslint-disable */
import ImageEditorNative from '../index.ts';

const requiredParams = {
  size: { width: 100, height: 100 },
  offset: { x: 0, y: 0 },
};

ImageEditorNative.cropImage('<test>', {
  ...requiredParams,
  includeBase64: true,
  // ^^^: if `true` then result has `base64` property as string
}).then((e) => {
  const a: string = e.base64;
  // @ts-expect-error - base64 is a string
  const b: number = e.base64;
});

ImageEditorNative.cropImage('<test>', {
  ...requiredParams,
  includeBase64: false,
  // ^^^: if `false` then result doesn't have `base64` property
}).then((e) => {
  // @ts-expect-error - base64 doesn't exist
  const a: string = e.base64;
});

ImageEditorNative.cropImage('<test>', {
  ...requiredParams,
  // includeBase64: false,
  // ^^^: if `undefined` then result doesn't have `base64` property
}).then((e) => {
  // @ts-expect-error - base64 doesn't exist
  const a: string = e.base64;
});

// Regression guard for the `CodegenTypes` deep import collapsing every
// `Double`/`Float`/`Int32` in the public API to `any`. If that import ever
// comes back, the directives below become "Unused '@ts-expect-error'" and
// `yarn ts` fails. See `src/NativeRNCImageEditor.ts`.
ImageEditorNative.cropImage('<test>', {
  // @ts-expect-error - offset.x must be a number
  offset: { x: 'oops', y: 0 },
  size: { width: 100, height: 100 },
});
ImageEditorNative.cropImage('<test>', {
  offset: { x: 0, y: 0 },
  // @ts-expect-error - size.width must be a number
  size: { width: 'wide', height: 100 },
});
ImageEditorNative.cropImage('<test>', {
  ...requiredParams,
  // @ts-expect-error - quality must be a number
  quality: 'high',
});
ImageEditorNative.cropImage('<test>', requiredParams).then((e) => {
  // @ts-expect-error - width is a number
  const w: string = e.width;
});
