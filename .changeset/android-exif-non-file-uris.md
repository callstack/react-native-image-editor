---
'@react-native-community/image-editor': patch
---

Apply EXIF orientation when cropping remote, `data:` and file-less `content://` images on Android

The EXIF orientation was only read from a file on disk, so for an image loaded by URL (and for `data:` URIs and `content://` URIs without a file path) it was treated as upright. A remote image with an EXIF orientation other than 1 was cropped from the wrong region of the raw pixels, and its EXIF block (orientation included) was not copied to the result. The EXIF data is now read from the image stream when there is no file; remote images come from Fresco's disk cache, so they aren't downloaded again.
