# Palette's Journal

## 2024-03-20 - Focus Management in Modals
**Learning:** React Portals move content out of the DOM hierarchy but not the React tree. Without a focus trap, keyboard users can accidentally tab out of the modal into the background content, which is disorienting.
**Action:** Always implement a focus trap (using a library or custom logic) for any modal or dialog component to ensure keyboard focus stays within the active context.
