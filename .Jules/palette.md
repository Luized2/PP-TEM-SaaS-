## 2026-02-05 - Accessible Helper Text
**Learning:** Form inputs lacked a standard way to render and associate helper text, requiring manual `aria-describedby` handling which is often missed.
**Action:** Use the `helperText` prop on `Input` component which automatically handles ID generation and `aria-describedby` linkage (combining with errors if present).
