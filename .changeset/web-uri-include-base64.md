---
'@react-native-community/image-editor': minor
---

fix(web): `result.uri` is now a data URI, and `includeBase64` is honored

On web, `result.uri` returned the bare base64 payload, so `<Image source={{ uri: result.uri }}>` rendered nothing — the documented behavior (and what iOS/Android return) is a URI. It is now a `data:` URI, and the bare payload stays on `result.base64`.

`includeBase64` was never read on web: `result.base64` was always present, and reading it (or spreading the result, or `JSON.stringify`, or inspecting it in DevTools) triggered a full `canvas.toDataURL()` that was never asked for. `base64` is now defined only when `includeBase64` is true, matching native, and the data URI is computed once and shared between `uri` and `base64`.

If you relied on the old web `result.uri` being the base64 payload, use `result.base64` (with `includeBase64: true`).
