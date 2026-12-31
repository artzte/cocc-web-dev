## Week 2 Quiz: Modern CSS architecture & extension tools

### Instructions

Answer each of these three questions about the reading in a short paragraph, in your own words. You
have 30 minutes once you start.

---

### Question 1: Layers and Specificity

A stylesheet starts with `@layer base, components;`. A rule in `base` uses an ID selector, and a
rule in `components` uses a single class. Both set the background color of the same element. Based
on [MDN: `@layer`](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer), explain which rule wins
and why.

---

### Question 2: The Limits in `clamp()`

A designer sets a heading to `font-size: 5vw`, so it grows and shrinks with the browser window.
Based on [web.dev Learn CSS: Functions](https://web.dev/learn/css/functions), explain why
`clamp(2rem, 5vw, 4rem)` would be a safer choice.

---

### Question 3: PostCSS and Sass Today

As discussed in
[Tailwind CSS Documentation: Compatibility](https://tailwindcss.com/docs/compatibility), modern CSS
handles nesting and variables without a preprocessor. Using what you read in
[PostCSS: Official Site](https://postcss.org/) or
[MDN Glossary: CSS Preprocessor](https://developer.mozilla.org/en-US/docs/Glossary/CSS_preprocessor),
explain one reason a team might still use a tool like PostCSS or Sass.
