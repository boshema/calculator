# Implementation Plan

0. Repository setup and docs audit.
1. Semantic HTML skeleton and accessible controls.
2. CSS design system and responsive keypad.
3. JS state/event wiring/display rendering, no arithmetic yet.
4. Digit and decimal input.
5. Operator selection and chaining.
6. Equals and safe arithmetic (no eval).
7. Clear, backspace, error recovery.
8. Keyboard and accessibility review.
9. Full regression and responsive QA.
10. Update docs and prepare GitHub delivery.

Each stage needs changed files, acceptance criteria, manual tests, and commit message.

## Approved implementation assumptions

- Left-to-right chaining.
- Last operator wins for consecutive operator presses.
- No-op Equals for incomplete input.
- Repeated Equals repeats the last operation.
- Recoverable controlled errors.
- Up to 12 significant display digits.