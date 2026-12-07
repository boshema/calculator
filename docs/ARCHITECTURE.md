# Architecture

- `index.html`: semantic controls and display; external CSS/JS links.
- `css/style.css`: presentation and responsive rules.
- `js/app.js`: state, input validation, events, calculation, rendering.

Suggested state: `currentInput` string, `previousValue` number/null, `operator`/null, `waitingForOperand` boolean, optional error state.

Flow: user action → handler → validate/update state → render display → accessible feedback.

Do not use `eval()`. Calculate through explicit operator handling and validated operands. Keep state, rendering, and calculation responsibilities clear.