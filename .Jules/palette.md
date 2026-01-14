## 2026-01-14 - Accessible Loading Indicators
**Learning:** Visual-only loading spinners (empty divs) are silent to screen readers, causing confusion during async operations.
**Action:** Always add `role="status"` and a visually hidden label (e.g., "Carregando...") to Spinner components to ensure blind users are informed of wait times.
