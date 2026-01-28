## 2026-01-28 - Missing Accessible Loading States
**Learning:** The Spinner component lacked `role="status"` and accessible text, making loading states invisible to screen readers. This is a critical pattern to enforce across all async operations.
**Action:** Ensure all loading indicators use `role="status"` and include visually hidden text explaining what is happening.
