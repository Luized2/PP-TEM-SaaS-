## 2025-02-18 - Spinner Accessibility Pattern
**Learning:** The `Spinner` component was purely visual (divs with CSS animations) and invisible to screen readers, meaning users would perceive silence during loading states.
**Action:** Always wrap visual spinners in `role="status"` and include visually hidden text (e.g., "Carregando...") that can be customized via props.
