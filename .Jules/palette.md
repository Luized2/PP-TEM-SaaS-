# Palette's Journal - Critical UX/A11y Learnings

## 2024-05-22 - Accessibility in Loading States
**Learning:** Loading spinners often lack semantic meaning for screen readers, leaving users unaware of the application state.
**Action:** Always include `role="status"` and visually hidden descriptive text (e.g., "Loading...") inside spinner components.
