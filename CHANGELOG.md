# @react-native-community/image-editor

## 5.1.2

### Patch Changes

- [#237](https://github.com/callstack/react-native-image-editor/pull/237) [`8526546`](https://github.com/callstack/react-native-image-editor/commit/8526546a06f94531b9d0c3e800b67e36b45f5996) Thanks [@retyui](https://github.com/retyui)! - Apply EXIF orientation when cropping remote, `data:` and file-less `content://` images on Android

  The EXIF orientation was only read from a file on disk, so for an image loaded by URL (and for `data:` URIs and `content://` URIs without a file path) it was treated as upright. A remote image with an EXIF orientation other than 1 was cropped from the wrong region of the raw pixels, and its EXIF block (orientation included) was not copied to the result. The EXIF data is now read from the image stream when there is no file; remote images come from Fresco's disk cache, so they aren't downloaded again.

- [#234](https://github.com/callstack/react-native-image-editor/pull/234) [`738eab3`](https://github.com/callstack/react-native-image-editor/commit/738eab343375c2240bbb20595edfa5a2237a48aa) Thanks [@retyui](https://github.com/retyui)! - Fix Android crop region for images with EXIF orientation 2, 4, 5 or 7

  `cropImage` only mapped the crop rect for the rotation orientations (90/180/270). Mirrored orientations (flip horizontal, flip vertical, transpose, transverse) were treated as upright, so the rect was used in stored-pixel coordinates: off-centre crops of 2 and 4 picked the mirrored region, and for 5 and 7, which also swap axes, the output had the wrong size and came from the wrong area. All four are now mapped like the rotation cases.

## 5.1.1

### Patch Changes

- [`8fa3e65`](https://github.com/callstack/react-native-image-editor/commit/8fa3e65f214c1e3b07ac015c35bc3b4354ba6906) Thanks [@retyui](https://github.com/retyui)! - Publish via npm trusted publishing with provenance
