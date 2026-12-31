# Week 2 Lecture Guide: Modern CSS architecture & extension tools

**Readings:**

- [web.dev Learn CSS: The Cascade](https://web.dev/learn/css/the-cascade)
- [web.dev Learn CSS: Specificity](https://web.dev/learn/css/specificity)
- [web.dev Learn CSS: Custom Properties](https://web.dev/learn/css/custom-properties)
- [web.dev Learn CSS: Nesting](https://web.dev/learn/css/nesting)
- [web.dev Learn CSS: Functions](https://web.dev/learn/css/functions)
- [web.dev Learn CSS: Logical Properties](https://web.dev/learn/css/logical-properties)
- [web.dev Learn Responsive Design: Theming](https://web.dev/learn/design/theming)
- [MDN: `@layer`](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer)
- [Tailwind CSS Documentation: Compatibility](https://tailwindcss.com/docs/compatibility)
- [PostCSS: Official Site](https://postcss.org/)
- [MDN Glossary: CSS Preprocessor](https://developer.mozilla.org/en-US/docs/Glossary/CSS_preprocessor)

**Format:** Interactive Lecture & Live Chrome DevTools Refactor
(`examples/week2/messy-styles.css`)  
**Duration:** ~22 Minutes  
**Prereq Context:** Week 1 (semantic HTML5, Git/PR workflow, Vite + Vitest starter kit)

---

## Pacing & Timeline

| Time              | Section                                         | Focus / Live Demo                                                             |
| :---------------- | :---------------------------------------------- | :---------------------------------------------------------------------------- |
| **00:00 - 03:30** | **1. Diagnosing a Specificity War**             | Inspect `.featured` and `.shop-notes h2` in `messy-styles.css`                |
| **03:30 - 09:30** | **2. Cascade Layers & Resets**                  | Declare `@layer reset, tokens, base, layout, components;`—delete `!important` |
| **09:30 - 13:30** | **3. Design Tokens & Dark Mode**                | `:root` custom properties + `light-dark()` / DevTools Rendering toggle        |
| **13:30 - 17:30** | **4. Native Nesting, `clamp()`, Logical Props** | Clean `.service-card`, fluid `h1`/`h2`, `padding-block`/`margin-inline`       |
| **17:30 - 20:00** | **5. PostCSS & Sass in Context**                | What PostCSS does, how Sass differs, what native CSS now handles              |
| **20:00 - 22:00** | **6. Wrap-Up & Week 2 Deliverables**            | `stylelint` + `test:watch`, Friday, Jan 15 deadline                           |

---

## 1. Diagnosing a Specificity War (3.5 mins)

### Live Demo Cues

1. Load `examples/week2/index.html` + `messy-styles.css` in Vite (`npm run dev`).
2. Open Chrome DevTools -> **Elements** -> inspect the middle card (`.service-card.featured`).
3. Hover over `#main-content .service-card` and `.featured` in the Styles pane to show Chrome's
   specificity tooltip `(1, 1, 0)` vs. `(0, 1, 0)`.
4. Uncheck `!important` on `.featured` right in DevTools so students watch the orange featured
   border vanish—explaining _why_ developers fall into the `!important` trap when selectors
   escalate.

---

## 2. Cascade Layers (`@layer`) & Resets (6 mins)

### Talking Points & Live Demo

- Show the cascade priority order: **Origin & `!important` -> `@layer` -> Specificity -> Source
  order**.
- Add `@layer reset, tokens, base, layout, components;` at the top of `main.css`.
- **What a reset is:** browsers style tags by default (show the "user agent stylesheet" rules on an
  `h1` in the Styles pane). A reset clears the defaults you don't want. Open the starter kit's
  `reset.css` and point out that everything in it is inside `@layer reset`.
- Link `reset.css` above `main.css` in `index.html`, then delete the `box-sizing` and `body` margin
  rules it replaces. The page looks the same.
- To show why the reset is in a layer, run the plain `starter/` page, where `main.css` adds text
  spacing back in `@layer base`. Remove the `@layer reset { }` wrapper from `reset.css`: the
  unlayered reset now wins, and the space under the heading disappears. Put the wrapper back.
- Move base heading rules into `@layer base` and `.service-card` / `.featured` into
  `@layer components`.
- Remove `#main-content` and remove `!important` from `.featured`—it immediately works cleanly!
- Brief note on `:where()` (0 specificity) vs. `:is()` (inherits highest specificity in its list).

---

## 3. Design Tokens & Dark Mode (4 mins)

### Talking Points & Live Demo

- Point out how `#1f3d4d` appears 7 times in `messy-styles.css`. If the client changes their brand
  color, you have to hunt down every occurrence.
- Extract tokens into `@layer tokens { :root { ... } }` (`--color-bg`, `--color-surface`,
  `--color-text`, `--color-brand`, `--color-accent`, `--space-*`).
- Add `color-scheme: light dark;` and demonstrate `light-dark(#f8f9fa, #12171c)` (and mention
  `@media (prefers-color-scheme: dark)` works just as cleanly if they prefer grouping dark tokens in
  one block).
- Open Chrome DevTools Command Menu (`Ctrl+Shift+P` / `Cmd+Shift+P`) -> **Show Rendering** -> toggle
  **prefers-color-scheme: dark** live so students watch the entire page flip cleanly without
  touching a single component rule!

---

## 4. Native Nesting, `clamp()`, and Logical Properties (4 mins)

### Live Demo Cues

- **Native CSS nesting**: Consolidate `.service-card`, `.service-card .card-title`,
  `.service-card .card-meta`, and `.service-card.featured` into one nested block. Warn against
  nesting more than 2–3 levels deep.
- **Fluid typography**: Replace the 40px/26px `@media (max-width: 640px)` jump on `h1` with
  `font-size: clamp(1.75rem, 3.5vw + 1rem, 2.5rem);`. Drag the DevTools Device Mode width handle
  slowly from 360px to 1200px and show the computed `font-size` scaling smoothly.
- **Logical properties**: Convert `margin-left`/`margin-right` to `margin-inline`,
  `padding-top`/`padding-bottom` to `padding-block`, and `.callout`'s `border-left` to
  `border-inline-start`. Briefly explain why writing-mode-aware properties matter for
  internationalization and cleaner shorthand.

---

## 5. PostCSS & Sass in Context (2.5 mins)

### Talking Points

- This covers the catalog's "CSS extension languages" topic. Concepts only: no exercise this week.
- **PostCSS** is a tool that runs plugins over CSS. Teams use it to add vendor prefixes, bundle
  imports, and lint. Students already use it indirectly, because Stylelint in the starter kit is
  built on it.
- **Sass** does a different job: it's a separate language that compiles to CSS. Show one line of
  `.scss` as the classic example (`$brand: #1f3d4d;`) so students recognize it in an existing
  codebase.
- **What native CSS now handles:** variables (custom properties, which are live at runtime) and
  nesting. It doesn't do build-time work like prefixing or bundling.
- Hands-on practice comes in Week 7 with Tailwind CSS, which takes care of prefixing and bundling
  itself.
- Rule of thumb: reach for modern native CSS first, and add a tool when there's a specific job for
  it.

---

## 6. Wrap-Up & Week 2 Deliverables (2 mins)

- Remind students to run `npm run test:watch` in a second terminal tab while refactoring and
  `npm run format` + `npm run check` (which runs Stylelint!) before pushing.
- Quiz 2 and Assignment 2 are due **Friday, January 15, 2027 at 11:59 PM** (and remember to run
  `git checkout main && git pull` before creating your `week2` branch!).
