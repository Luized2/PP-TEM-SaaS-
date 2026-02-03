## 2024-05-22 - Combining aria-describedby for Form Accessibility
**Learning:** When an input has both helper text and an error message, `aria-describedby` must reference BOTH element IDs. Replacing the helper ID with the error ID removes context for screen reader users who still need the guidance.
**Action:** Always implement `aria-describedby` using a joined string of all relevant description IDs: `[helperId, errorId].filter(Boolean).join(" ")`.
