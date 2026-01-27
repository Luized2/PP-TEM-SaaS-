## 2025-02-18 - Accessible Form Helper Text
**Learning:** Form components (like Input) must combine multiple IDs (error + helper) in `aria-describedby` to ensure screen readers announce all relevant context. Simple string concatenation isn't enough; filtering nulls is required.
**Action:** Apply this `[errorId, helperId].filter(Boolean).join(" ")` pattern to all future form components (Textarea, Select, etc.).
