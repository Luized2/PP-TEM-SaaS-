## 2025-02-18 - Input Helper Text Accessibility
**Learning:** Inputs often need both error messages and helper text linked via `aria-describedby`.
**Action:** When updating form components, ensure `aria-describedby` can handle multiple space-separated IDs (e.g., `error-id helper-id`) to support both descriptions simultaneously.
