# Palette's Journal

## 2026-01-31 - Accessible Form Helper Text Pattern
**Learning:** For accessible form components in this repository, combine IDs for aria-describedby using the pattern `[errorId, helperId].filter(Boolean).join(" ")` to ensure screen readers announce all relevant context.
**Action:** Use this pattern when enhancing other form components (Select, Textarea) to support helper text.
