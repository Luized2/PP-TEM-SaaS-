## 2024-05-23 - Spinner Accessibility
**Learning:** Common UI components like Spinners often lack accessibility roles (`status` or `progressbar`) and hidden text, leaving screen reader users in the dark during loading states.
**Action:** Always wrap visual-only loading indicators with `role="status"` and include a visually hidden text label (e.g., "Loading...").
