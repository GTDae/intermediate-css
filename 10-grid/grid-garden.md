# CSS Grid Garden, levels 1 to 28

[Grid Garden](https://cssgridgarden.com/) is a game: each level shows a garden on a 5 by 5 grid and you write the one CSS line that waters the carrots or poisons the weeds. The Odin Project assigns levels 1 to 17 with the Positioning Grid Elements lesson and 18 to 28 with Advanced Grid Properties.

## Levels 1 to 17: placing an item

| # | Answer | What it teaches |
|---|--------|-----------------|
| 1 | `grid-column-start: 3;` | Items are placed by grid **lines**, not by cells. Line 3 is the third vertical border |
| 2 | `grid-column-start: 5;` | Same, at the last column |
| 3 | `grid-column-end: 4;` | Start 1, end 4 covers three columns |
| 4 | `grid-column-end: 2;` | The end can be smaller than the start. The item just runs the other way |
| 5 | `grid-column-end: -2;` | Negative numbers count lines from the right |
| 6 | `grid-column-start: -3;` | Same for the start |
| 7 | `grid-column-end: span 2;` | `span` gives a width in tracks instead of an end line |
| 8 | `grid-column-end: span 5;` | Span the whole row |
| 9 | `grid-column-start: span 3;` | `span` on the start measures back from the end |
| 10 | `grid-column: 4 / 6;` | Shorthand: start / end |
| 11 | `grid-column: 2 / span 3;` | The shorthand takes `span` too (`2 / 5` is the same thing) |
| 12 | `grid-row-start: 3;` | Rows work exactly like columns |
| 13 | `grid-row: 3 / 6;` | Row shorthand |
| 14 | `grid-column: 2;` and `grid-row: 5;` | Both together place one cell |
| 15 | `grid-column: 2 / 6;` and `grid-row: 1 / 6;` | Both together cover a block |
| 16 | `grid-area: 1 / 2 / 4 / 6;` | Four values: row start / column start / row end / column end |
| 17 | `grid-area: 2 / 3 / 5 / 6;` | Items can overlap |

## Levels 18 to 28: order and the grid itself

| # | Answer | What it teaches |
|---|--------|-----------------|
| 18 | `order: 1;` | Items not placed by hand flow in source order. `order` moves one, default is 0 |
| 19 | `order: -1;` | Negative order moves items to the front |
| 20 | `grid-template-columns: 50% 50%;` | The number of values is the number of columns |
| 21 | `grid-template-columns: repeat(8, 12.5%);` | `repeat(count, size)` |
| 22 | `grid-template-columns: 100px 3em 40%;` | Units can be mixed |
| 23 | `grid-template-columns: 1fr 5fr;` | `fr` shares out the space: one sixth and five sixths |
| 24 | `grid-template-columns: 50px 1fr 1fr 1fr 50px;` | Fixed columns are taken off first, `fr` shares what is left |
| 25 | `grid-template-columns: 75px 3fr 2fr;` | Same idea with unequal shares |
| 26 | `grid-template-rows: 50px 0 0 0 1fr;` | A track can be 0. Five rows, and the fifth takes everything under the first 50px |
| 27 | `grid-template: 60% 1fr / 200px 1fr;` | Shorthand: rows / columns |
| 28 | `grid-template: 1fr 50px / 20% 1fr;` | Rows / columns again, read from a picture |

## How these were checked, honestly

Not by playing the game in a browser. The game's source file holds each level's brief and the answer it tests against, and I read both. So these answers were written with the official ones in view, and where the game accepts several spellings (level 11, level 18) I picked one that the brief describes. Treat this file as a study sheet, not as proof I worked each one out cold. The best use of it is to play the 28 levels yourself, which takes about twenty minutes, and only look here when stuck.

## The three ideas that carry the whole game

1. **You place items on lines, not in cells.** A grid with 5 columns has 6 vertical lines. `grid-column: 2 / 4` means "from line 2 to line 4", which is two columns.
2. **Everything has a shorthand.** `grid-column-start` and `-end` fold into `grid-column`. `grid-column` and `grid-row` fold into `grid-area`. `grid-template-rows` and `-columns` fold into `grid-template`. Rows always come first.
3. **`fr` is "a share of what is left"** after fixed sizes are taken out.
