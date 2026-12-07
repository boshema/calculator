# Calculator State Schema

No persistent database; state is in memory.

```js
{
  currentInput: "0",
  previousValue: null,
  operator: null,
  waitingForOperand: false,
  error: null,
  repeatOperator: null,
  repeatOperand: null
}
```

- Input remains a string while typing.
- `previousValue` is finite number or null.
- `operator` is `+`, `-`, `*`, `/`, or null.
- Error state is explicit and recoverable.
- `repeatOperator` and `repeatOperand` support repeated Equals behavior.
- Do not use localStorage/sessionStorage unless scope changes.

This is a proposal; document approved alternatives in DECISIONS.md.