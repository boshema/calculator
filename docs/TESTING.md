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