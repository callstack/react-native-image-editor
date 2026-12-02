import type { Spec } from './NativeRNCImageEditor.ts';

type ImageCropDataFromSpec = Parameters<Spec['cropImage']>[1];

export interface ImageCropData extends Omit<
  ImageCropDataFromSpec,
  'headers' | 'resizeMode' | 'format'
> {
  headers?: Record<string, string> | Headers;
  format?: 'png' | 'jpeg' | 'webp';
  resizeMode?: 'contain' | 'cover' | 'stretch' | 'center';
  // ^^^ codegen doesn't support union types yet
  // so to provide more type safety we override the type here
}

export interface CropResult extends Omit<
  AsyncReturnType<Spec['cropImage']>,
  'type'
> {
  type: 'image/jpeg' | 'image/png' | 'image/webp';
  // ^^^ codegen doesn't support union types yet
}

/**
 * `cropImage` result for a given `includeBase64` value.
 *
 * `boolean` (a value not known at compile time) resolves to the full
 * `CropResult`, whose `base64` is optional — the honest answer when the
 * branch can't be picked statically.
 */
export type CropResultFor<B extends boolean> = [B] extends [true]
  ? CropResult & { base64: string }
  : [B] extends [false]
    ? Omit<CropResult, 'base64'>
    : CropResult;

/**
 * The `cropImage` signature, shared by the native and web entry points.
 *
 * The result type keys off the literal `includeBase64` value: `true` →
 * `base64: string` present; `false`/absent → `base64` absent; a `boolean`
 * that isn't statically known → `base64?: string`, which is the honest
 * answer for a pre-typed `ImageCropData` variable.
 *
 * `src/__typetests__/index.ts` asserts both entry points declare this
 * signature. It catches type drift only: each implementation's *behavior*
 * (notably honoring `includeBase64`) needs a runtime test to cover it.
 */
export type CropImageFunction = <B extends boolean = false>(
  uri: string,
  cropData: Omit<ImageCropData, 'includeBase64'> & { includeBase64?: B }
) => Promise<CropResultFor<B>>;

// Utils
type AsyncReturnType<T> = T extends (...args: any[]) => Promise<infer R>
  ? R
  : never;
