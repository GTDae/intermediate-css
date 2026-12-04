# CSS Diner, all 32 levels

[CSS Diner](https://flukeout.github.io/) is a game. Each level shows a table of plates, bentos, apples, oranges and pickles, and you type the selector that picks the wiggling items. These are my answers, with the idea each level teaches.

| # | Answer | What it teaches |
|---|--------|-----------------|
| 1 | `plate` | Type selector |
| 2 | `bento` | Type selector again |
| 3 | `#fancy` | ID selector |
| 4 | `plate apple` | Descendant: an apple anywhere inside a plate |
| 5 | `#fancy pickle` | ID plus descendant |
| 6 | `.small` | Class selector |
| 7 | `orange.small` | Type and class chained, no space |
| 8 | `bento orange.small` | Descendant plus a chained selector |
| 9 | `plate, bento` | Comma groups two selectors |
| 10 | `*` | Universal selector, everything |
| 11 | `plate *` | Everything inside a plate |
| 12 | `plate + apple` | Next-sibling: the apple straight after a plate |
| 13 | `bento ~ pickle` | General sibling: every pickle after a bento |
| 14 | `plate > apple` | Child: an apple directly on a plate, not deeper |
| 15 | `plate orange:first-child` | The first child, if it is an orange |
| 16 | `plate apple:only-child, plate pickle:only-child` | An element that is its parent's only child |
| 17 | `.small:last-child` | The last child |
| 18 | `plate:nth-child(3)` | Count from the start |
| 19 | `bento:nth-last-child(3)` | Count from the end |
| 20 | `apple:first-of-type` | First of its own type, other types ignored |
| 21 | `plate:nth-of-type(even)` | Every even one of a type |
| 22 | `plate:nth-of-type(2n+3)` | Formula: start at 3, then every 2nd |
| 23 | `plate apple:only-of-type` | The only one of its type in its parent |
| 24 | `.small:last-of-type` | Last of its type (answers the level for both the orange and the apple) |
| 25 | `bento:empty` | Elements with no children |
| 26 | `apple:not(.small)` | Negation |
| 27 | `[for]` | Has the attribute at all |
| 28 | `plate[for]` | Type plus attribute |
| 29 | `[for="Vitaly"]` | Attribute equals a value |
| 30 | `[for^="Sa"]` | Attribute starts with |
| 31 | `[for$="ato"]` | Attribute ends with |
| 32 | `[for*="obb"]` | Attribute contains |

Two things worth keeping from it:

- `:first-child` asks "is this element the first child of its parent?" `:first-of-type` asks "is it the first of its own tag among its siblings?" Level 20 only works with the second.
- `nth-child(2n+3)` reads as a formula. n counts 0, 1, 2 and so on, so it picks 3, 5, 7.

How these were checked: not by playing the game in a browser. A script loaded each level's table markup from the game's own source into jsdom and compared what my selector picks against what the game's official selector picks. All 32 pick exactly the same elements. Four of mine are worded differently from the official answer (15, 16, 18 and 23) and still select the same items.
