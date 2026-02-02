## 2025-10-26 - [Form Accessibility Pattern]
**Learning:** Form inputs need a consistent way to associate both error messages AND helper text for screen readers.
**Action:** Use the pattern `[errorId, helperId].filter(Boolean).join(" ")` for `aria-describedby` in all form components.
