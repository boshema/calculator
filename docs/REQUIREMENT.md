# Requirements

## Functional
- F01 digits 0–9.
- F02 one decimal point per numeric entry.
- F03 addition, subtraction, multiplication, division.
- F04 Equals/Enter calculates.
- F05 Clear resets calculation.
- F06 Backspace removes last entered character.
- F07 chained operations follow documented rules.
- F08 invalid input and division by zero handled gracefully.
- F09 keyboard digits, decimal, operators, Enter/Equals, Backspace, Escape.
- F10 app remains usable after an error.

## Non-functional
- Semantic HTML and accessible names.
- Responsive from mobile to desktop; no horizontal overflow.
- Visible keyboard focus and readable contrast.
- Separate files; no dependencies, backend, external API, or `eval()`.
- No uncaught errors in normal use.

Every requirement must have a reproducible test in TESTING.md.