# Calculator Project

A responsive calculator built with **Semantic HTML5, CSS3, and Vanilla JavaScript**.

## Features
- Digits, decimals, +, −, ×, ÷
- Clear, backspace, equals, chained operations
- Keyboard support, accessible controls, responsive layout
- Safe handling of malformed input and division by zero

## Run
Open `index.html` in a modern browser. No build step or dependencies.

## Structure
```text
calculator/
├── docs/
├── index.html
├── css/style.css
└── js/app.js
```

## Constraints
No frameworks, libraries, backend, external API, `eval()`, or persistence unless scope is approved.

## Workflow
Read docs → audit → approve plan → implement one stage → review → test → commit/push.

## Behavior
- Chained operations evaluate left-to-right.
- The latest consecutive operator replaces the pending operator.
- Repeated Equals repeats the previous operation.
- Equals with incomplete input is a no-op.
- Division by zero and overflow use recoverable error states.