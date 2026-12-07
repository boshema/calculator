# Product Requirements

## User stories
- Enter values and operations and calculate results.
- Correct entry with Backspace or reset with Clear.
- Receive understandable feedback for invalid operations.
- Operate essential controls by keyboard.
- Use the app on mobile without horizontal scrolling.

## Interaction rules
- Decimal is limited to one per current entry.
- Consecutive operators replace the previously pending operator.
- Pressing `-` with no active calculation starts a negative value.
- Chained operations evaluate left-to-right; `2 + 3 × 4 =` is `20`.
- Equals on incomplete input is a no-op.
- Repeated Equals repeats the last operation and operand.
- Division by zero shows a controlled error and permits recovery.
- After a result, digit starts a new calculation; operator continues from result.

## Out of scope
Scientific functions, memory, history, themes, persistence, backend, and external services unless approved.