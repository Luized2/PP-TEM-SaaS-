## 2025-02-18 - Input Helper Text & Missing Dependencies
**Learning:** `prop-types` is widely used in components but was missing from `package.json`. Also, `react-router-dom` imports cause Jest failures due to ESM/CRA conflicts.
**Action:** When working on UI components, ensure `prop-types` is installed. Prefer isolated unit tests that don't import `react-router-dom` to avoid environment issues.
