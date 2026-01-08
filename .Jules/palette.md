## 2024-05-23 - Critical Accessibility: Loading States
**Learning:** Common UI components like Spinners are often visual-only, leaving screen reader users completely unaware of loading states. When a button's content is replaced by a spinner, the button effectively becomes empty/silent to a blind user.
**Action:** Always include `role="status"` and visually hidden text (e.g., "Loading...") in Spinner components. Ensure this text is customizable via props for context (e.g., "Saving...", "Deleting...").
