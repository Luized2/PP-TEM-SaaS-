## 2024-05-24 - [Accessible Spinners]
**Learning:** Visual-only loading indicators (spinners) completely block screen reader users from understanding status changes.
**Action:** Always wrap visual spinners in `role="status"` and include `.visually-hidden` text that explicitly says "Loading..." or the specific action being waited on.
