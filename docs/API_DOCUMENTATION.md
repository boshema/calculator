# Internal API Documentation

There is no external API or backend. Document actual internal functions as implemented. Suggested responsibilities:

- `handleDigit(digit)` — validate/apply digit.
- `handleDecimal()` — append decimal if allowed.
- `handleOperator(operator)` — select/apply operation.
- `calculate(a, operator, b)` — explicit arithmetic and guards.
- `handleEquals()` — calculate completed operation.
- `clearCalculator()` — reset state.
- `handleBackspace()` — safely remove last character.
- `renderDisplay()` — update visual and accessible display.
- `handleKeyboard(event)` — map supported keys.

Use appropriate names; keep functions focused and testable.