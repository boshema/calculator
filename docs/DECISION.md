# Decisions

Record date, decision, alternatives, rationale, and impact.

- **D001 No dependencies:** HTML5/CSS3/Vanilla JS for transparent fundamentals.
- **D002 No eval:** explicit arithmetic is safer and clearer.
- **D003 No persistence:** state stays in memory; avoids unrelated complexity.
- **D004 Browser-only:** no backend or external API.

Add decisions rather than silently changing established behavior.

## Open behavior decisions

- **D005 Left-to-right chaining:** `2 + 3 * 4 =` evaluates as `20`, not with mathematical precedence.
- **D006 Consecutive operators:** the last operator pressed replaces the pending operator.
- **D007 Negative entry:** pressing `-` with no active calculation starts a negative value; pressing it while an operator is pending replaces that pending operator.
- **D008 Incomplete equals:** pressing Equals with no pending operation or while waiting for an operand performs no calculation and leaves the display unchanged.
- **D009 Repeated equals:** repeats the last operation and operand (for example, `5 + 2 = =` produces `9`).
- **D010 Division by zero and overflow:** show `Cannot divide by zero` or `Out of range` in a recoverable error state.
- **D011 Display precision:** use up to 12 significant digits and remove negative zero.
- **D012 Leading zeros:** replace the initial `0` when entering a digit, while preserving `0` before a decimal point.