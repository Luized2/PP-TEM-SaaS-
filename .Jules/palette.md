## 2024-05-23 - Input Helper Text
**Learning:** `react-scripts` v5 with React 19 and Jest 27 might have trouble resolving ESM modules like `react-router-dom` v7 in tests.
**Action:** When testing UI components in this environment, try to isolate them from `App.js` or complex dependencies if possible, or expect test failures related to module resolution for modern libraries.
