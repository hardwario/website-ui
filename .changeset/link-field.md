---
'@hubpav/hwio-web-runtime': patch
---

A link typed into a `type="url"` field without its scheme ("drive.google.com/…") gets `https://` when the visitor leaves the field; the browser used to refuse it and keep the form from being sent.
