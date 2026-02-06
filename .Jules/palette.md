## 2024-05-22 - [Spinner Accessibility Gap]
**Learning:** Found a foundational `Spinner` component lacking `role="status"` and accessible text, rendering loading states invisible to screen readers. This pattern likely propagates to all buttons and loading states in the app.
**Action:** Ensure all visual status indicators have a semantic equivalent (`role="status"`, `role="alert"`) and hidden text labels.
