# Product Requirements

## User stories
- Enter values and operations and calculate results.
- Correct entry with Backspace or reset with Clear.
- Receive understandable feedback for invalid operations.
- Operate essential controls by keyboard.
- Use the app on mobile without horizontal scrolling.

## Interaction rules
- Decimal is limited to one per current entry.
- Consecutive operators and negative values follow an explicitly documented rule.
- Equals on incomplete input is safe.
- Division by zero shows a controlled error and permits recovery.
- After a result, digit starts a new calculation; operator continues from result.

## Out of scope
Scientific functions, memory, history, themes, persistence, backend, and external services unless approved.