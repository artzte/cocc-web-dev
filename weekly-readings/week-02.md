# Week 2 Reading Summary: Modern CSS Architecture & Extension Tools

**Sources:**

- [web.dev Learn CSS: The Cascade](https://web.dev/learn/css/the-cascade)
- [web.dev Learn CSS: Specificity](https://web.dev/learn/css/specificity)
- [web.dev Learn CSS: Custom Properties](https://web.dev/learn/css/custom-properties)
- [web.dev Learn CSS: Nesting](https://web.dev/learn/css/nesting)
- [web.dev Learn CSS: Functions](https://web.dev/learn/css/functions)
- [web.dev Learn CSS: Logical Properties](https://web.dev/learn/css/logical-properties)
- [web.dev Learn Responsive Design: Theming](https://web.dev/learn/design/theming)
- [Tailwind CSS Documentation: Compatibility](https://tailwindcss.com/docs/compatibility)
- [PostCSS: Official Site](https://postcss.org/)
- [MDN Glossary: CSS Preprocessor](https://developer.mozilla.org/en-US/docs/Glossary/CSS_preprocessor)
- [MDN: `@layer`](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer)

---

### 1. The Cascade, Specificity, and `@layer`

- When multiple CSS rules match the same element, the browser resolves conflicts in order of:
  1. Origin & importance (`!important`)
  2. **Cascade layers (`@layer`)**
  3. Specificity (`#id` > `.class`/attribute/pseudo-class > element)
  4. Order of appearance
- **Cascade layers (`@layer`)** let you declare precedence up front in one line:
  `@layer reset, tokens, base, layout, components;` A single class selector in a later layer
  (`components`) cleanly beats a higher-specificity selector in an earlier layer (`base`),
  eliminating the need for `!important` hacks.
- **Zero-specificity helpers**: `:where(...)` contributes `0` specificity (great for resets and base
  defaults), while `:is(...)` takes the highest specificity in its selector list.

---

### 2. Design Tokens with CSS Custom Properties

- Custom properties (`--color-brand`, `--space-md`) are **live runtime variables** inherited down
  the DOM tree—unlike Sass variables (`$brand`), which disappear at compile time.
- Because they are live in the browser, you can override a few tokens inside
  `@media (prefers-color-scheme: dark)` or on a single component class (`.featured`) and every rule
  referencing those tokens updates automatically.
- Always pair tokens with a fallback when helpful (`var(--color-accent, #2c5367)`).

---

### 3. Native CSS Nesting

- Browsers now support CSS nesting natively—no Sass compiler required:
  ```css
  .service-card {
    padding: var(--space-md);

    & .card-title {
      margin-block: 0 var(--space-xs);
    }

    &:hover {
      border-color: var(--color-accent);
    }
  }
  ```
- **Keep nesting shallow (2–3 levels max).** Deeply nested selectors produce high specificity and
  fragile stylesheets that break whenever HTML structure shifts.

---

### 4. Fluid Sizing Functions & Logical Properties

- **`clamp(min, preferred, max)`** scales typography and spacing smoothly across viewports without
  scattered media queries—for example, `font-size: clamp(1.75rem, 3.5vw + 1rem, 2.75rem);`.
- **`min()` and `max()`** let containers stay fluid while respecting caps, such as
  `width: min(100% - 2rem, 68rem);`.
- **Logical properties** replace physical directions (`left`/`right`/`top`/`bottom`) with
  writing-mode-aware axes:
  - `inline` axis (horizontal in English): `margin-inline`, `padding-inline`, `border-inline-start`
  - `block` axis (vertical in English): `margin-block`, `padding-block`

---

### 5. Light/Dark Theming & CSS Extension Languages

- **Theming**: Combine `color-scheme: light dark;` on `:root` with either the modern
  `light-dark(lightColor, darkColor)` function or `@media (prefers-color-scheme: dark)` token
  overrides.
- **PostCSS** is a tool that runs plugins over your CSS, for example to add vendor prefixes, bundle
  imported files, or lint. It works on CSS; it isn't a language of its own.
- **Sass** is a separate language that compiles to CSS, and the classic example of a CSS extension
  language. For years teams relied on it because plain CSS lacked variables and nesting.
- **What native CSS now handles**: variables and nesting work in the browser without a preprocessor.
  Teams still use these tools for build-time jobs such as prefixing and bundling, or because an
  existing codebase already depends on them.
- **Tailwind CSS**, which we use in Week 7, bundles imports and adds vendor prefixes itself. Its
  documentation says to think of Tailwind as your preprocessor.
