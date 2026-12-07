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

## Implemented behavior

- `handleDigit(digit)` appends or starts a digit entry.
- `handleDecimal()` adds only one decimal point to the current entry.
- `handleOperator(operator)` chains operations left-to-right and replaces a pending consecutive operator.
- `calculate(a, operator, b)` performs explicit arithmetic and controls divide-by-zero/overflow errors.
- `handleEquals()` supports incomplete no-op and repeated Equals behavior.
- `resetState()` / `clearCalculator()` reset all state.
- `handleBackspace()` removes the final character safely.
- `render()` updates the display and accessible status.