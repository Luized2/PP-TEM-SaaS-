## 2026-02-04 - Accessible Helper Text Pattern
**Learning:** Standard form inputs often lack accessible ways to provide non-error guidance. Linking helper text via `aria-describedby` (combined with error IDs) is essential for screen readers.
**Action:** When adding helper text to inputs, ensure it's programmatically associated with the input using `aria-describedby` and follows the pattern `${id}-helper`.
