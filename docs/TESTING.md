# Testing Plan

Record actual browser/version and results; never claim tests passed without running them.

| ID | Action | Expected |
|---|---|---|
| T01 | 7 + 5 = | 12 |
| T02 | 9 − 4 = | 5 |
| T03 | 6 × 3 = | 18 |
| T04 | 8 ÷ 2 = | 4 |
| T05 | 0.5 + 0.25 = | 0.75 |
| T06 | Enter 1.2.3 | second decimal rejected/ignored |
| T07 | 5 ÷ 0 = | controlled error, no crash |
| T08 | Clear | resets pending state and display |
| T09 | 123 then Backspace | 12 |
| T10 | incomplete expression then Equals | safe documented behavior |
| T11 | 2 + 3 × 4 | documented chaining rule |
| T12 | keyboard operations | match button behavior |
| T13 | Escape | documented clear behavior |
| T14 | recover after error | app usable |
| T15 | 320px viewport | no overflow |
| T16 | keyboard navigation | visible focus and controls usable |
| T17 | normal use in console | no uncaught errors |

Also test repeated equals, negatives, leading zeros, large values, and floating-point display.

## Required acceptance matrix

| ID | Action | Expected |
|---|---|---|
| T18 | `-5 + 2 =` | `-3` |
| T19 | `2 + × 3 =` | `6` using the last operator |
| T20 | `5 + 2 = =` | `9` |
| T21 | `5 + =` | display remains `5` |
| T22 | `0007` | display is `7` |
| T23 | `-5` then Backspace | `-` |
| T24 | enter a result, press `* 2 =` | continues calculation from the result |
| T25 | divide by zero, then digit | digit starts a new calculation |
| T26 | repeat digits/operations rapidly | no uncaught errors or stuck operand state |

Record in every run: browser name and version, operating system, viewport sizes, pass/fail, and console observations.