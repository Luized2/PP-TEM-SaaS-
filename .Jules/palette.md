## 2024-05-22 - [Accessible Input Helper Text]
**Learning:** Screen readers need both error messages AND helper text to be associated with an input. Using `aria-describedby` with space-separated IDs allows both to be announced.
**Action:** When adding helper text to form fields, always combine it with error message IDs: `const describedBy = [errorId, helperId].filter(Boolean).join(" ");`.
