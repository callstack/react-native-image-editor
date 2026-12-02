---
'@react-native-community/image-editor': minor
---

Export the public `ImageCropData` and `CropResult` types, and key the `cropImage` result on `includeBase64`

`import type { ImageCropData } from '@react-native-community/image-editor'` failed with TS2614 — the README names these types but the entry points only had a default export. Both native and web entry points now re-export them, along with `CropImageFunction` and `CropResultFor`.

`cropImage`'s three overloads are replaced by one generic signature keyed on the literal `includeBase64` value, fixing two holes: a pre-typed `ImageCropData` variable with `includeBase64: true` reported `r.base64` as missing (TS2339) although it was present at runtime, and `includeBase64: someBoolean` matched no overload (TS2769) although it is runtime-valid. `includeBase64` whose value isn't statically known now resolves to `base64?: string`.

If you worked around the first hole with `(r as any).base64`, that cast is no longer needed.
