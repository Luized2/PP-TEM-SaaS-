## 2024-05-22 - [Accessible Spinner]
**Learning:** Purely visual loading indicators (like Spinners) leave screen reader users in the dark, especially when they replace button text.
**Action:** Always add `role="status"` and visually hidden text to loading indicators. Use a `.visually-hidden` utility class to keep it clean.
