## 2026-01-30 - Input Helper Text Accessibility
**Learning:** Form inputs require persistent guidance (helper text) separate from validation errors. `aria-describedby` must link both IDs when both exist.
**Action:** Implement `helperText` prop in form components and combine IDs: `[errorId, helperId].filter(Boolean).join(" ")`.
