---
'@react-native-community/image-editor': patch
---

Fix Android crop region for images with EXIF orientation 2, 4, 5 or 7

`cropImage` only mapped the crop rect for the rotation orientations (90/180/270). Mirrored orientations (flip horizontal, flip vertical, transpose, transverse) were treated as upright, so the rect was used in stored-pixel coordinates: off-centre crops of 2 and 4 picked the mirrored region, and for 5 and 7, which also swap axes, the output had the wrong size and came from the wrong area. All four are now mapped like the rotation cases.
