## Week 2 Quiz: Modern CSS Architecture & Extension Tools

### Instructions

Answer each of these three questions in a short paragraph, in your own words. The first is about the
reading. The other two are about your own Week 2 project, so finish Assignment 2 first and have
`projects/week2/src/styles/main.css` open when you start.

You have 30 minutes once you start.

---

### Question 1: PostCSS and Sass Today

As discussed in
[Tailwind CSS Documentation: Compatibility](https://tailwindcss.com/docs/compatibility), modern CSS
handles nesting and variables without a preprocessor. Using what you read in
[PostCSS: Official Site](https://postcss.org/) or
[MDN Glossary: CSS Preprocessor](https://developer.mozilla.org/en-US/docs/Glossary/CSS_preprocessor),
explain one reason a team might still use a tool like PostCSS or Sass.

---

### Question 2: Winning Without `!important`

The original stylesheet needed `!important` to make `.featured` override `.service-card`. Paste the
rule that styles your featured card now. Based on
[web.dev Learn CSS: The Cascade](https://web.dev/learn/css/the-cascade), explain why it wins without
`!important`. The reason might be layer order, specificity, or source order, depending on how you
organized your file.

---

### Question 3: Your `clamp()` Heading

Paste the `clamp()` value you used for your `h1`. Based on
[web.dev Learn CSS: Functions](https://web.dev/learn/css/functions), explain how its three arguments
control the heading's size as the browser window goes from narrow to wide.
