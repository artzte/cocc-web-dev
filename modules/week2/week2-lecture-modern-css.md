## Week 2 Lecture: Modern CSS architecture & extension tools

If you have ever added `!important` to a CSS rule just to make a color change stick, you have met a
specificity war. On a multi-page business site, unstructured CSS turns small design tweaks into a
game of whack-a-mole.

In this lecture we look at how modern native CSS solves stylesheet organization—using `@layer`,
custom properties, native nesting, `clamp()`, logical properties, and built-in dark mode—and where
tools like PostCSS and Sass still fit.

---

### Key Lecture Topics

1. **The Cascade & `@layer`**: Controlling precedence explicitly with
   `@layer reset, tokens, base, layout, components;` so component styles cleanly win over base
   styles without high specificity or `!important`.
2. **CSS Resets**: Clearing the browser's default styles so you start from a known baseline, and why
   a reset belongs in the first layer.
3. **Design Tokens via CSS Custom Properties**: Defining palette, typography, and spacing tokens
   once in `:root`, and overriding them cleanly for dark mode or component variants.
4. **Native CSS Nesting**: Writing concise, grouped component rules natively without a preprocessor,
   while staying shallow (2–3 levels max).
5. **Fluid Sizing (`clamp()`, `min()`, `max()`)**: Replacing jagged breakpoint font jumps with
   smooth fluid scaling.
6. **Logical Properties**: Using `margin-inline`, `padding-block`, and `border-inline-start` so
   spacing describes document flow rather than fixed left/right edges.
7. **Light/Dark Theming**: Supporting `prefers-color-scheme` with `color-scheme: light dark` and
   either `light-dark()` or `@media (prefers-color-scheme: dark)`.
8. **CSS Extension Languages (PostCSS & Sass)**: What PostCSS does and why teams use it, how it
   differs from a preprocessor like Sass, and which of those jobs native CSS now handles.

---

### Modern Native CSS vs. Legacy Preprocessor Patterns

| Problem                    | Legacy Sass / Preprocessor Pattern     | Modern Native CSS Equivalent                            |
| :------------------------- | :------------------------------------- | :------------------------------------------------------ |
| Shared colors & spacing    | `$brand: #1f3d4d;` (compile-time)      | `--color-brand: #1f3d4d;` (live runtime variable)       |
| Grouping component styles  | Sass nested blocks (`.card { h3 {} }`) | Native CSS nesting (`.card { & .title {} }`)            |
| Dark mode theming          | Separate compiled stylesheet / classes | `color-scheme: light dark;` + `light-dark()` / `@media` |
| Avoiding `!important` wars | Rigid BEM naming or deep overrides     | `@layer reset, tokens, base, layout, components;`       |
| Responsive heading sizes   | Multiple `@media` font-size steps      | `font-size: clamp(1.75rem, 3.5vw + 1rem, 2.5rem);`      |

#### Layered & Tokenized CSS Example

```css
@layer reset, tokens, base, layout, components;

@layer tokens {
  :root {
    color-scheme: light dark;
    --color-bg: light-dark(#f8f9fa, #12171c);
    --color-surface: light-dark(#ffffff, #1b232b);
    --color-text: light-dark(#1c242b, #e8eef2);
    --color-brand: light-dark(#1f3d4d, #7ab3cf);
    --color-accent: light-dark(#b5542b, #e07a52);
    --space-sm: 0.75rem;
    --space-md: 1.25rem;
    --space-lg: 2.5rem;
  }
}

@layer components {
  .service-card {
    background-color: var(--color-surface);
    padding-block: var(--space-md);
    padding-inline: var(--space-md);

    & .card-title {
      margin-block: 0 var(--space-sm);
    }

    &.featured {
      border: 2px solid var(--color-accent);
    }
  }
}
```

---

### Why Start with a Reset

Every browser has a built-in stylesheet. It's why an `<h1>` is large and bold, a `<p>` has space
around it, and `<body>` has a margin before you write any CSS. A **CSS reset** is a short set of
rules that clears the defaults you don't want, so the spacing on your page comes from your own CSS.

Your starter kit has one in `src/styles/reset.css`. It removes default margins, sets `box-sizing`,
and keeps images from overflowing. It leaves bullets and heading sizes alone, because most pages
still want those.

The whole file sits inside `@layer reset`, and that matters. Rules in a later layer always beat
rules in an earlier one, so with `reset` first in your layer order, a plain `p` rule in `base`
overrides the reset. CSS that isn't in any layer beats all layered CSS, so the same reset without a
layer would wipe out the margins you set in `base` and `components`.

---

### Where PostCSS and Sass Fit

PostCSS and Sass get mentioned together, but they do different jobs:

- **PostCSS** is a tool that runs plugins over your CSS. Teams use it for jobs like adding vendor
  prefixes, bundling `@import`ed files, and linting. You already use it indirectly: Stylelint, the
  CSS linter in your starter kit, is built on it.
- **Sass** is a separate language that compiles to CSS. It is the classic example of a CSS extension
  language, and you'll still see `.scss` files in existing projects.

Native CSS now handles variables and nesting, the two features people most often used Sass for. It
doesn't do build-time work like prefixing or bundling, so tools still have a place. In Week 7 you'll
use one hands-on: Tailwind CSS, whose documentation suggests you
[think of Tailwind itself as your preprocessor](https://tailwindcss.com/docs/compatibility).

---

### Resources & References

- **Lecture Guide**:
  - [Week 2 Lecture Guide: Modern CSS architecture & extension tools](../../lectures/week2-modern-css.md)
- **Readings**:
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
  - [Week 2 Reading Summary](../../weekly-readings/week-02.md)
- **MDN References**:
  - [MDN: Using CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
  - [MDN: Using CSS Nesting](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_nesting/Using_CSS_nesting)
  - [MDN: `clamp()`](https://developer.mozilla.org/en-US/docs/Web/CSS/clamp)
  - [MDN: `light-dark()`](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark)
- **Fixture & Assignment**:
  - [Week 2 Unorganized Stylesheet Fixture](../../examples/week2/README.md)
  - [Week 2 Assignment: Modern CSS architecture refactor](week2-assignment-css-architecture.md)
