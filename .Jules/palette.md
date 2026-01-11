## 2025-05-23 - Spinner Accessibility
**Learning:** Loading indicators without `role="status"` and accessible text are invisible to screen readers, leaving users guessing if an action is processing.
**Action:** Always wrap loading animations in a container with `role="status"` and include a `.visually-hidden` text description.
