# Calculator State Schema

No persistent database; state is in memory.

```js
{
  currentInput: "0",
  previousValue: null,
  operator: null,
  waitingForOperand: false,
  error: null
}
```

- Input remains a string while typing.
- `previousValue` is finite number or null.
- `operator` is `+`, `-`, `*`, `/`, or null.
- Error state is explicit and recoverable.
- Do not use localStorage/sessionStorage unless scope changes.

This is a proposal; document approved alternatives in DECISIONS.md.