# intermediate-css

My lesson builds for the **Intermediate CSS Concepts** section of [The Odin Project](https://www.theodinproject.com/), Full Stack JavaScript path. The ten lessons in this section mostly assign reading. I built one small page per lesson so there is something to open and poke at afterwards. Open `index.html` to start.

| # | Lesson | Folder | What is in it |
|---|--------|--------|---------------|
| 1 | Default Styles | `01-default-styles` | The same page with browser defaults only and with Josh Comeau's reset, every rule commented |
| 2 | CSS Units | `02-units` | rem against em, em padding, px against rem text, vw and vh |
| 3 | More Text Styles | `03-text-styles` | System font stack, two self-hosted fonts with `@font-face`, text properties, and MDN's web fonts exercise |
| 4 | More CSS Properties | `04-more-properties` | background, border, border-radius, box-shadow, overflow, opacity |
| 5 | Advanced Selectors | `05-selectors` | A demo page, all 32 CSS Diner answers, and MDN's five selector tasks |
| 6 | Positioning | `06-positioning` | static, relative, absolute, fixed, sticky, z-index |
| 7 | CSS Functions | `07-functions` | calc, min, max, clamp |
| 8 | Custom Properties | `08-custom-properties` | A dark, light and follow-my-system theme switch |
| 9 | Browser Compatibility | `09-compatibility` | `@supports` checks and progressive enhancement |
| 10 | Frameworks and Preprocessors | none | Reading only, notes below |
| Grid section | Introduction to Grid to Using Flexbox and Grid | `10-grid` | Explicit and implicit tracks, line placement, named areas, auto-fit with minmax, grid with flex inside, and Grid Garden levels 1 to 28 |

## Ten things worth remembering

1. A reset is a set of opinions. Only keep a rule you can explain.
2. `rem` for most sizes, `em` when something should scale with its own text, `px` for hairlines.
3. Form controls do not inherit the page font until you tell them to (`font: inherit`).
4. `font-display: swap` shows fallback text at once and swaps the web font in later.
5. One colon is a pseudo-class (a state or position). Two colons is a pseudo-element (a part of an element).
6. `:first-child` without a combinator matches at every depth. `> :first-child` is usually what you mean. The MDN task 3 test caught me on this.
7. `position: relative` on a parent, with nothing else, makes it the anchor for absolute children.
8. `min()` sets a maximum and `max()` sets a minimum.
9. Custom properties are inherited. Redeclare one on a parent and everything inside reads the new value.
10. Write the rule that works everywhere first, then add the newer feature inside `@supports`.

## Frameworks and preprocessors, my notes

- A **CSS framework** (Bootstrap, Tailwind, Bulma) gives you ready-made classes. Fast to start with, but every site built on the defaults looks alike, and you can lean on it without ever learning CSS properly. The Odin Project deliberately holds them back until the basics are solid.
- A **preprocessor** (Sass, Less, Stylus) is a language that compiles to CSS and added variables, nesting, mixins and loops before CSS had them. CSS now has custom properties and native nesting, so the gap is smaller than it was.
- Worth knowing they exist and being able to read them. Not needed for anything in this course.

## How it was checked

- CSS Diner answers: compared in jsdom against the game's official selectors on each level's own markup. 32 of 32 select the same elements.
- MDN selector tasks: 13 jsdom checks on matched elements and computed colours.
- Theme switch: 7 jsdom checks, including a bad saved value falling back to dark.
- Layout pages: screenshots in headless Chrome.

Fonts in `03-text-styles/fonts` are Chakra Petch and IBM Plex Mono, both under the SIL Open Font License. The fonts in `mdn-web-fonts/fonts` come from MDN's learning-area repo.
