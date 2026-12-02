/* eslint-disable */
import ImageEditorNative from '../index.ts';
import ImageEditorWeb from '../index.web.ts';
import type {
  CropImageFunction,
  CropResult,
  ImageCropData,
} from '@react-native-community/image-editor';
// ^^^ resolved through `tsconfig.json` `paths` to `src/index` — the same
// public entry point consumers use.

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
// --- `includeBase64` whose value isn't statically known (H6) ---
// Must resolve to a result whose `base64` is optional — not to the
// no-`base64` type (which reported `base64` missing although it was present
// at runtime) and not to the required-`base64` type.
const flag: boolean = Math.random() > 0.5;
ImageEditorNative.cropImage('<test>', {
  ...requiredParams,
  includeBase64: flag,
}).then((e) => {
  const a: string | undefined = e.base64;
  // @ts-expect-error - `base64` may be undefined
  const b: string = e.base64;
});

// A pre-typed `ImageCropData` variable (the example app's pattern) infers the
// optional-`base64` result too. Previously overload 1 matched it and reported
// `base64` missing even with `includeBase64: true` set at runtime.
const preTyped: ImageCropData = { ...requiredParams, includeBase64: true };
ImageEditorNative.cropImage('<test>', preTyped).then((e) => {
  const a: string | undefined = e.base64;
});

// --- the public types are importable from the package (H5) ---
// Fails with TS2614 if the entry points stop re-exporting them, and fails if
// the shape drifts: `ImageCropData` requires `offset`/`size`, so `{}` wouldn't
// satisfy it.
const typedParams: ImageCropData = requiredParams;
ImageEditorNative.cropImage('<test>', typedParams);
const typedResult: Promise<CropResult> = ImageEditorNative.cropImage('<test>', {
  ...requiredParams,
  includeBase64: true,
});
void typedResult;

// --- native and web have the same `cropImage` signature (H7) ---
// This checks the *declared* signature only: it catches one entry point's
// type drift, not its runtime behavior. Verified negative — reintroducing
// the old "web always computes `base64`" bug leaves this file clean, since
// `index.web.ts` casts its return through `as CropResultFor<B>` unconditionally.
// Nothing in this repo checks that each platform *implements* `includeBase64`;
// that still needs a runtime test.
const nativeImpl: CropImageFunction = ImageEditorNative.cropImage;
const webImpl: CropImageFunction = ImageEditorWeb.cropImage;
void nativeImpl;
void webImpl;
