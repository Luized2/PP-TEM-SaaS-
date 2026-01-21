# Palette's Journal

## 2025-02-18 - Input Helper Text Pattern
**Learning:** Inputs with complex validation rules (like passwords) need explanation *before* error validation triggers. Standard error messages come too late in the interaction flow.
**Action:** Implemented `helperText` prop in Input component to allow proactive guidance via `aria-describedby` linkage, ensuring accessible context for screen readers.
