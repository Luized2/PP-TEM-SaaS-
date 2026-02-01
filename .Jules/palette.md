## 2024-05-22 - Accessibility Gaps in Core Components
**Learning:** Core components like `Spinner` rely purely on visual cues (CSS animations) and lack semantic roles (e.g., `role="status"`) or accessible labels, making loading states invisible to screen readers.
**Action:** Systematically audit core components for ARIA roles and labels, starting with `Spinner` in the next iteration.
