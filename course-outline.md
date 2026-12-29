# CIS 295 — Web Development II

## Course Description

Gain a deeper understanding of HTML (for structure) and CSS (for style) while creating multi-page
websites suitable for businesses and organizations. Explore web development's more advanced
techniques useful for improving usability and user experience. Plan and design websites for desktop
and mobile users.

- **Term:** Winter 2027 (Monday, January 4 – Friday, March 19, 2027; 11 weeks including Finals Week)
- **Credits:** 4 (online / asynchronous)
- **Recommended preparation:** [CIS 195](https://catalog.cocc.edu/course-outlines/cis-195/) (Web
  Development I)
- **Assumed background:** Basic HTML and CSS, multi-page linking, folder/file management, and using
  a code editor. No prior JavaScript, CLI, or Git experience is assumed.

## Course Learning Outcomes

1. Utilize the most recent HTML elements and CSS properties to create and style webpage content.
2. Plan, construct, and style webpage layouts for multiple devices and users.
3. Construct website features commonly found on large website projects.
4. Integrate site management concepts such as SEO and accessibility into a website’s plan, layout,
   and design.

## Key Winter 2027 Calendar Dates

- **First day of classes:** Monday, January 4, 2027 (Week 1)
- **Martin Luther King Jr. Day (college closed):** Monday, January 18, 2027 _(Week 3 runs Tuesday,
  January 19 – Friday, January 22)_
- **Last day to drop with no grade on transcript:** Friday, February 19, 2027 (end of Week 7)
- **Last day to drop with a W grade:** Wednesday, March 10, 2027 (Week 10)
- **Finals Week (Final Project Review & Approval):** Monday, March 15 – Friday, March 19, 2027
  (Week 11)

## Materials and Technology

There is no paid textbook. Assigned readings use Google's free
[web.dev Learn](https://web.dev/learn) series, [MDN Web Docs](https://developer.mozilla.org/),
official Tailwind CSS and Google Search Central documentation, and one Nielsen Norman Group article
on usability.

| Tool                            | Purpose                                                                       |
| ------------------------------- | ----------------------------------------------------------------------------- |
| **VS Code**                     | Code editor (with built-in Git Source Control and integrated terminal)        |
| **Git + GitHub**                | Version control and PR-based submissions (HTTPS Git in VS Code; GUI optional) |
| **Node.js (LTS) / npm**         | Running the starter kit, linters, tests, formatter, and build scripts         |
| **Vite**                        | Local dev server and multi-page production build                              |
| **Vitest + jsdom**              | Live HTML/DOM/CSS tests via `npm run test:watch` and `npm test`               |
| **Prettier + HTML/CSS linters** | Consistent formatting and automated markup/stylesheet checks                  |
| **Tailwind CSS v4**             | Utility-first CSS framework introduced in Week 7 (`@tailwindcss/vite`)        |
| **AWS CloudFront**              | Course hosting via GitHub Actions (replaces legacy FTP uploads)               |
| **Browser DevTools + axe**      | Layout inspection, Accessibility Tree, Lighthouse, and performance auditing   |

Students should create a GitHub account using their COCC email and apply for the
[GitHub Student Developer Pack](https://education.github.com/pack) in Week 1.

### Starter Kit

Scaffolded in Week 1 from the course template repository. Students create a private repository from
the template, add `artzte` as a collaborator, submit the repository link on Canvas (Assignment 1a),
clone via HTTPS (no SSH key or WSL setup required), and run `npm install`.

**`package.json` scripts:**

```json
{
  "scripts": {
    "start": "vite",
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest",
    "lint": "npm run lint:html && npm run lint:css",
    "lint:html": "html-validate \"*.html\"",
    "lint:css": "stylelint \"src/**/*.css\"",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "check": "npm run lint && npm run format:check && npm test && npm run build"
  }
}
```

## Assessment

| Component                                              | Weight |
| ------------------------------------------------------ | ------ |
| Weekly Quizzes (10 × 3 short-essay items)              | 20%    |
| Weekly Assignments (9 assignments; Week 9 is bye week) | 40%    |
| Final Project (4 equal milestones)                     | 40%    |

- There is **no midterm exam and no final exam**.
- Weekly quizzes and assignments are due **Friday at 11:59 PM** of their own week. The one exception
  is Assignment 1a, the course repository link, which is due **Wednesday, January 6 at 11:59 PM**.
- **Each quiz has three short-essay questions and a 30-minute time limit.** One question is about
  the week's reading, and two ask students to explain something in their own project for that week,
  so it's best to finish the assignment first. (Quiz 9 uses the Final Project test deployment,
  because Week 9 has no assignment.)
- Each new week's module is published by 11:59 PM on the Friday before that week starts.
- Each weekly assignment comes with its tests, ready to copy and paste, so students don't write any
  test code. Passing the tests is the minimum, not the grade: they can't check layout, contrast, or
  keyboard behavior.
- **Class catch-up / bye week (Week 9):** The third week from the end of the term has a lecture and
  quiz but no weekly assignment, so students can catch up on prior work and deploy the first version
  of the Final Project (Milestone 3).
- **Your lowest quiz and weekly assignment grades will be dropped.** All four final project
  deliverables, however, are required.
- Late work is accepted without penalty through Sunday, March 14 (before Finals Week).

## Final Project

Students plan, design, build, audit, and deploy a **multi-page business or organization website**
using modern HTML and CSS, deployed to the course CloudFront hosting via GitHub Actions.

### Submission

All milestones are submitted by opening a Pull Request with `artzte` tagged as reviewer and posting
the PR link (and live CloudFront preview URL once deployed) on Canvas.

### Milestones

| #   | Week                | Due Date                                                                 | Deliverable                                                                                             | Submit                                            |
| --- | ------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| 1   | Week 4 (Jan 25–29)  | **Fri, Jan 29**                                                          | **Proposal** — business/org concept, target audience, site map (≥4 pages), core user tasks              | PR with `projects/final/README.md`                |
| 2   | Week 7 (Feb 15–19)  | **Fri, Feb 19**                                                          | **Design Document** — mobile/desktop wireframes, design tokens & contrast ratios, nav & form plan       | PR updating `projects/final/README.md`            |
| 3   | Week 9 (Mar 1–5)    | **Fri, Mar 5**                                                           | **Initial Structure (Test Deploy)** — multi-page shell, shared nav/footer, ≥2 styled pages live         | PR + live CloudFront URL on Canvas                |
| 4   | Week 11 (Mar 15–19) | **Mon, Mar 15 (PR)**<br>**Wed, Mar 17 (Review)**<br>**Fri, Mar 19 (OK)** | **Final Submission** — complete, accessible, SEO-ready multi-page site deployed and linked on portfolio | Initial PR Mar 15; review Mar 17; approval Mar 19 |

### Requirements (Final Submission)

- **Multi-page site:** At least 4 distinct, cohesive pages (e.g., Home, Services/Menu/Catalog,
  About, Contact/Booking) with consistent shared navigation and footer.
- **Native browser CSS only:** No Tailwind or other CSS frameworks.
- **Modern HTML & CSS:** Valid semantic HTML5 landmarks, CSS custom properties (design tokens),
  `@layer`, Flexbox and CSS Grid (plus at least one Container Query), and responsive media
  (`<picture>` / `srcset` / modern formats).
- **Large-site features:** Responsive navigation (desktop + mobile drawer), at least one modern
  native UI primitive (`<dialog>`, Popover API, or `<details>` accordion), and a complete accessible
  web form with native validation and clear error states. (You may reuse the Week 6 form
  confirmation script. A real site would need a form service or server there.)
- **Accessibility & UX:** Passes keyboard-only navigation, visible focus states, WCAG AA color
  contrast, `prefers-reduced-motion` support, and zero critical axe DevTools issues.
- **SEO & Performance:** Per-page `<title>` and meta descriptions, Open Graph tags, JSON-LD
  structured data (`LocalBusiness` or `Organization`), `robots.txt`, `sitemap.xml`, and Lighthouse
  scores of 90+ across Performance, Accessibility, Best Practices, and SEO, measured on your local
  production build (`npm run build`, then `npm run preview`).
- **Tooling & Deployment:** Passes linting, formatting, and the production build (`npm run lint`,
  `npm run format:check`, and `npm run build`), deployed to CloudFront via GitHub Actions, and
  showcased from the student's Week 10 developer portfolio.

The final project is not graded with tests. Leave the starter kit's `test/starter.test.js` in place,
though: the deploy workflow runs it as a basic check that the page isn't broken, and deleting it
blocks deployment. For it to pass, `index.html` needs to:

- have a `<header>`, `<main>`, `<footer>`, and one `<h1>`
- link its main stylesheet exactly as `./src/styles/main.css`, with your `@layer` order declared in
  that file (you can add more stylesheets alongside it)

---

## 11-Week Course Outline

### Week 1 (Jan 4 – Jan 8) — Modern Dev Workflow & Semantic Foundations

**Due:** Assignment 1a (repository link) Wednesday, January 6; Quiz 1 and Assignment 1b Friday,
January 8

**Reading:**

- [web.dev Learn HTML: Document Structure](https://web.dev/learn/html/document-structure)
- [web.dev Learn HTML: Semantic HTML](https://web.dev/learn/html/semantic-html)
- [web.dev Learn HTML: Headings and Sections](https://web.dev/learn/html/headings-and-sections)

**Topics:**

- Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`,
  `<footer>`) and clean heading hierarchy
- Browser DevTools fundamentals: Elements panel, Styles/Computed box model, Device Mode
- Git & GitHub workflow: repositories, branches, commits, diffs, and Pull Requests (using GitHub
  Desktop or VS Code Source Control over HTTPS; CLI optional)
- Modern static deployment: GitHub Actions -> CloudFront (how push-to-deploy replaces legacy FTP)
- Course starter kit: Vite dev server, Prettier formatting, and HTML/CSS linting

**Assignment 1a (Create Your Course Repository), due Wednesday, January 6:** Complete/incomplete,
worth zero points. Everything happens in the browser.

- Create a GitHub account (with COCC email) and apply for the GitHub Student Developer Pack.
- Create your private course repository from the template and add `artzte` as a collaborator.
- Submit the repository link on Canvas so I can set up your deployment credentials.

**Assignment 1b (Setup + Semantic Refactor), due Friday, January 8:** The graded Week 1 assignment.

- Install the tools, clone your repository, and run `npm install` and `npm run dev`.
- Set up your starter portfolio page.
- Refactor a provided "div soup" business homepage fixture (`examples/week1/`) into clean, valid
  semantic HTML with proper landmarks and heading hierarchy.
- Open a Pull Request with `artzte` as reviewer and verify the live CloudFront deploy URL.

**Quiz 1:**

- _Reading:_ why semantic landmarks beat generic `<div>`s
- _Your project:_ one `<article>` from your page, and why it isn't a `<section>`
- _Your project:_ one `<h3>` from your page, and why that heading level is right

---

### Week 2 (Jan 11 – Jan 15) — Modern CSS Architecture & Extension Tools

**Due:** Friday, January 15

**Reading:**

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

**Topics:**

- Mastering the cascade: `@layer` (reset, base, layout, components, utilities) and
  `:is()`/`:where()`
- Design tokens with CSS custom properties (color palettes, spacing scales, typography)
- Native CSS nesting and keeping selectors shallow and maintainable
- Fluid sizing and modern CSS functions (`clamp()`, `min()`, `max()`, `calc()`)
- Logical properties (`margin-inline`, `padding-block`) and theming (`prefers-color-scheme`,
  `light-dark()`)
- **CSS extension languages (concepts only):** What PostCSS does and why teams use it, how it
  differs from a preprocessor like Sass, and which of those jobs native CSS now handles. Hands-on
  practice comes with Tailwind CSS in Week 7.

**Assignment 2:** Refactor a provided unorganized multi-section stylesheet (`examples/week2/`) into
a layered architecture (`@layer`) using CSS custom property design tokens, native nesting, fluid
`clamp()` typography, and automatic light/dark mode support.

**Quiz 2:**

- _Reading:_ one reason a team might still use a tool like PostCSS or Sass
- _Your project:_ your featured-card rule, and why it wins without `!important`
- _Your project:_ your `h1` `clamp()` value, and what its three arguments do

---

### Week 3 (Jan 19 – Jan 22) — Responsive Layout Systems: Grid, Flexbox & Container Queries

_Note: Monday, January 18 is Martin Luther King Jr. Day (college closed)._

**Due:** Friday, January 22

**Reading:**

- [web.dev Learn CSS: Flexbox](https://web.dev/learn/css/flexbox)
- [web.dev Learn CSS: Grid](https://web.dev/learn/css/grid)
- [web.dev Learn CSS: Container Queries](https://web.dev/learn/css/container-queries)
- [web.dev Learn Responsive Design: Media Queries](https://web.dev/learn/design/media-queries)
- [web.dev Learn Responsive Design: Macro Layouts](https://web.dev/learn/design/macro-layouts)
- [web.dev Learn Responsive Design: Micro Layouts](https://web.dev/learn/design/micro-layouts)
- [web.dev Learn Responsive Design: Responsive Images](https://web.dev/learn/design/responsive-images)
- [web.dev Learn Responsive Design: The Picture Element](https://web.dev/learn/design/picture-element)

**Topics:**

- Mobile-first planning: macro page layouts (CSS Grid) vs. micro component layouts (Flexbox)
- CSS Grid mastery: `grid-template-areas`, `minmax()`, `auto-fit`/`auto-fill`, and `subgrid`
- **Media queries (`@media`)**: mobile-first width queries, with breakpoints chosen where the
  content needs them rather than at device sizes
- **Container Queries (`@container`)**: styling components based on their container width rather
  than only the viewport
- Choosing between them: media queries for the page and user preferences, container queries for
  reusable components, and neither when `auto-fit` or `clamp()` already does the job
- Responsive media: `srcset`, `sizes`, `<picture>` art direction, `aspect-ratio`, and modern formats
  (WebP/AVIF)
- Inspecting Grid/Flex overlays and responsive breakpoints in DevTools

**Assignment 3:** Build a responsive multi-band layout for a local business showcase (copy and image
assets provided in `examples/week3/`) using CSS Grid for page structure that goes from one column to
two with one `@media` breakpoint, Flexbox for internal card alignment, a reusable card component
styled with `@container` that adapts cleanly in both a wide main column and a narrow sidebar, and
responsive `<picture>` hero imagery.

**Quiz 3:**

- _Reading:_ how Grid and Flexbox differ, and when to choose each
- _Your project:_ one `@container` rule from your card, and what it changes when the card's
  container gets wider
- _Your project:_ the width you chose for your `@media` breakpoint, and why the layout needed to
  change there

---

### Week 4 (Jan 25 – Jan 29) — Usability, UX & Web Accessibility

**Due:** Friday, January 29

**Reading:**

- [Nielsen Norman Group: Usability 101: Introduction to Usability](https://www.nngroup.com/articles/usability-101-introduction-to-usability/)
- [web.dev Learn Accessibility: ARIA and HTML](https://web.dev/learn/accessibility/aria-html)
- [web.dev Learn Accessibility: Focus](https://web.dev/learn/accessibility/focus)
- [web.dev Learn Accessibility: Color and Contrast](https://web.dev/learn/accessibility/color-contrast)
- [web.dev Learn Accessibility: Animation and Motion](https://web.dev/learn/accessibility/motion)
- [web.dev Learn Accessibility: Manual Testing](https://web.dev/learn/accessibility/test-manual)
- [web.dev Learn Forms: How to Test Forms for Usability](https://web.dev/learn/forms/usability-testing)
  _(the same steps work for any page, so apply them to your landing page; the analytics and A/B
  testing sections are optional)_
- _Optional:_
  [web.dev Learn Accessibility: Content Structure](https://web.dev/learn/accessibility/structure)
- _Optional:_
  [web.dev Learn Accessibility: Automated Testing](https://web.dev/learn/accessibility/test-automated)

**Topics:**

- **What usability is:** whether people can finish their task easily, and how that differs from
  accessibility (a page can pass axe and still be confusing)
- **Scannable pages:** clear visual hierarchy, meaningful headings, plain-language copy, and an
  obvious next step
- **Predictable interaction:** consistent navigation, links and buttons that say what they do, and
  tap targets of at least 24×24 CSS pixels (WCAG 2.2 AA, with some exceptions)
- **A quick usability test:** give someone a realistic task, watch without helping, note where they
  get stuck, then fix it
- WCAG 2.2 AA fundamentals (Perceivable, Operable, Understandable, Robust)
- Keyboard-only navigation, tab order, skip links, and `:focus-visible`
- Color contrast ratios, readable typography, alt text strategy (informative vs. decorative images)
- Respecting user preferences (`prefers-reduced-motion`, `prefers-contrast`)
- First rule of ARIA: prefer native HTML semantics over manual ARIA roles
- Auditing workflow: DevTools Accessibility Tree, Lighthouse Accessibility, axe DevTools, and manual
  keyboard testing

**Assignment 4:** Audit and remediate an intentionally broken business landing page
(`examples/week4/`). The page has seven planted problems, and its landmarks and headings are already
correct:

- **Five accessibility problems:** a clickable `<div>` that should be a `<button>`, a missing focus
  indicator, low color contrast, missing or unhelpful image alt text, and an animation that ignores
  `prefers-reduced-motion`.
- **Two usability problems:** vague button labels and buried contact details.

Fix them until axe DevTools reports zero critical issues and keyboard navigation works end-to-end.
Then watch one person (a classmate, friend, or family member is fine) try one task on your fixed
page for about 10 minutes. In your PR description, summarize the key issues you found and fixed,
what you saw during the test, and one change you made because of it.

**Quiz 4:**

- _Reading:_ how a page can be accessible but still hard to use
- _Your project:_ one place you swapped a generic element for a native one, and how that follows the
  first rule of ARIA
- _Your project:_ your `prefers-reduced-motion` rule, and what changes for a visitor who has that
  setting on

**Final Project Milestone 1 — Proposal due (Friday, Jan 29):** Open a PR adding
`projects/final/README.md` with your business/organization concept, target audience, site map (≥4
pages), and core user tasks.

---

### Week 5 (Feb 1 – Feb 5) — Large-Scale Navigation, Browser History & Native UI Primitives

**Due:** Friday, February 5

**Reading:**

- [web.dev Learn HTML: Navigation](https://web.dev/learn/html/navigation)
- [web.dev Learn HTML: Details and Summary](https://web.dev/learn/html/details)
- [web.dev Learn HTML: Dialog](https://web.dev/learn/html/dialog)
- [web.dev Learn CSS: Popover and Dialog](https://web.dev/learn/css/popover-and-dialog)
- [web.dev Learn CSS: Anchor Positioning](https://web.dev/learn/css/anchor-positioning)
- [web.dev Learn CSS: Transitions](https://web.dev/learn/css/transitions)
- [MDN: What is a URL?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL)
- [MDN: History API](https://developer.mozilla.org/en-US/docs/Web/API/History_API) _(conceptual
  overview)_

**Topics:**

- Information architecture for large websites: primary nav, multi-column dropdowns/mega-menus,
  breadcrumbs (`aria-current="page"`), mobile drawers, and structured footer sitemaps
- **Browser history, URLs, query parameters & bookmarks:**
  - How the browser's session history stack works when users click `<a href>` links, jump to hash
    fragments (`#section`), or submit `GET` forms (`?category=...&sort=...`)
  - The user contract of the web: hitting the **Back button** must restore the previous view, and
    **reloading or opening a bookmark** must restore the exact view that was bookmarked
  - Why web apps should not break browser navigation (avoiding fake `<div>` links or trapping
    shareable view state purely in memory without reflecting it in the URL), and deciding which
    state belongs in the URL (paths, query params, hashes) vs. ephemeral UI (`<dialog>`, `popover`,
    `<details>`)
- Native `<details>` and `<summary>` (including exclusive accordions with matching `name`
  attributes)
- Native `<dialog>` modals: top layer, `::backdrop`, Escape key dismissal, and built-in focus return
- The Popover API (`popover`, `popovertarget`) for declarative menus and tooltips with zero JS
- Introduction to CSS Anchor Positioning and subtle transitions (`prefers-reduced-motion`-safe)
- Minimal progressive-enhancement JS: small, readable event hookups (e.g., `dialog.showModal()`)
  where HTML alone needs a one-line trigger

**Assignment 5:** Build a large-site navigation and interactive disclosure shell (site map fixture
in `examples/week5/`) featuring: a responsive header with real `<a href>` links and a desktop
category dropdown using the Popover API, a mobile drawer or quick-info modal using `<dialog>`,
accessible breadcrumbs, bookmarkable section fragment links (`#...`) or `GET` filter query links
that work cleanly with the browser Back button, a multi-column footer sitemap, and an FAQ accordion
using `<details name="...">`.

**Quiz 5:**

- _Reading:_ how a modal `<dialog>` differs from a popover
- _Your project:_ your breadcrumb's `aria-current="page"`, and what it tells visitors
- _Your project:_ one fragment link or query link from your page, and what someone sees when they
  open it from a bookmark

---

### Week 6 (Feb 8 – Feb 12) — Designing Accessible Web Forms

**Due:** Friday, February 12

**Reading:**

- [web.dev Learn Forms: Form Element](https://web.dev/learn/forms/form-element)
- [web.dev Learn Forms: Form Fields](https://web.dev/learn/forms/form-fields)
- [web.dev Learn Forms: Design Basics](https://web.dev/learn/forms/design-basics)
- [web.dev Learn Forms: Validation](https://web.dev/learn/forms/validation)
- [web.dev Learn Forms: Accessibility](https://web.dev/learn/forms/accessibility)
- [web.dev Learn Forms: Autofill](https://web.dev/learn/forms/autofill)
- [web.dev Learn Forms: Styling Form Controls](https://web.dev/learn/forms/styling-form-controls)

**Topics:**

- Semantic form structure: explicit `<label for>`, `<fieldset>`, and `<legend>`
- Choosing the right controls and modern input types (`email`, `tel`, `url`, `date`, `number`,
  `<datalist>`)
- Mobile and UX ergonomics: `autocomplete`, `inputmode`, `enterkeyhint`, clear microcopy,
  single-column vs. grouped layouts
- Native HTML constraint validation (`required`, `minlength`, `pattern`, `type`) and styling states
  with `:user-valid` / `:user-invalid`
- Accessible error messaging and helper text (`aria-describedby`, `aria-live`)
- Styling form controls cleanly (`accent-color`, focus states, responsive button alignment)
- How static-site forms connect to real submission endpoints (conceptual overview of `action`/method
  and hosted form handlers)
- What a form actually sends: only fields with a `name`, no unchecked checkboxes, and each control's
  `value` rather than its visible label

**Assignment 6:** Build a responsive, accessible business booking or service-quote form (field specs
in `examples/week6/`) with grouped `<fieldset>` sections, mobile-optimized `inputmode` and
`autocomplete` attributes, native validation styled with `:user-valid`/`:user-invalid`, accessible
helper text, and keyboard/screen-reader-friendly feedback.

- **Thank-you dialog:** Write a `<dialog>` that thanks the visitor, and add the provided
  `form-confirmation.js` with one script tag. On a valid submit, it opens your dialog and lists each
  submitted field's name and value. Nothing leaves the browser, and you don't write any JavaScript.
  Every field you fill in must appear in that list with a sensible name.
- **Usability test:** Using the same steps as Week 4, watch one person for about 10 minutes. Can
  they find the form from the provided homepage, and can they submit it successfully? Note what you
  saw and one change you made in your PR description.

**Quiz 6:**

- _Reading:_ why a placeholder is not a label
- _Your project:_ one field's `autocomplete` value, and how it helps someone filling in your form on
  a phone
- _Your project:_ one hint or error message you linked with `aria-describedby`, and what the link
  does for a screen reader user

---

### Week 7 (Feb 15 – Feb 19) — CSS Frameworks: Tailwind CSS & Multi-Page Reuse

**Due:** Friday, February 19

**Reading:**

- [Tailwind CSS Documentation: Styling with Utility Classes](https://tailwindcss.com/docs/styling-with-utility-classes)
- [Tailwind CSS Documentation: Responsive Design](https://tailwindcss.com/docs/responsive-design)
- [Tailwind CSS Documentation: Theme Variables](https://tailwindcss.com/docs/theme)
- [MDN: Using Custom Elements](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements)
  _(optional; conceptual overview for reusable headers/footers)_

**Topics:**

- Comparing styling strategies on real teams: modern native CSS, utility-first frameworks
  (**Tailwind CSS v4**), component libraries (Bootstrap), and classless frameworks (Pico)
- Setting up Tailwind CSS v4 with Vite (`@tailwindcss/vite`) and CSS-first configuration (`@theme`)
- Responsive prefixes, state variants (`hover:`, `focus-visible:`, `dark:`), and avoiding utility
  sprawl
- Managing shared layouts across multi-page sites without copy-paste drift (Vite HTML partials
  plugin or lightweight reusable custom elements for shared `<site-header>` / `<site-footer>`)
- Deciding when a CSS framework helps vs. when native CSS is cleaner (Tailwind is for the Week 7
  assignment only; the Final Project uses native browser CSS)

**Assignment 7:** Build a responsive business pricing page (content fixture in `examples/week7/`)
using Tailwind CSS v4 configured with custom brand tokens in `@theme`, responsive grid/flex
utilities, dark mode support, and accessible focus states. This week's provided tests replace the
starter test, which expects `@layer` in your stylesheet.

**Quiz 7:**

- _Reading:_ one tradeoff between utility-first CSS and semantic class names
- _Your project:_ one token from your `@theme` block, and a utility class it gives you
- _Your project:_ one element with a responsive prefix such as `md:`, and how it looks below and
  above that width

**Final Project Milestone 2 — Design Document due (Friday, Feb 19):** Open a PR updating
`projects/final/README.md` with mobile and desktop wireframes (hand-drawn photos are fine), color
tokens with verified WCAG contrast ratios, typography scale, navigation plan, and form design.

---

### Week 8 (Feb 22 – Feb 26) — SEO, Performance & Site Management

**Due:** Friday, February 26

**Reading:**

- [web.dev Learn HTML: Metadata](https://web.dev/learn/html/metadata)
- [web.dev Learn Performance: Why Speed Matters](https://web.dev/learn/performance/why-speed-matters)
- [web.dev Learn Performance: General HTML Performance](https://web.dev/learn/performance/general-html-performance)
- [web.dev Learn Performance: Image Performance](https://web.dev/learn/performance/image-performance)
- [web.dev Learn Performance: Lazy-Load Images and Iframes](https://web.dev/learn/performance/lazy-load-images-and-iframe-elements)
- [web.dev Learn Performance: Optimize Web Fonts](https://web.dev/learn/performance/optimize-web-fonts)
- [Google Search Central: SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

**Topics:**

- Semantic and technical SEO: descriptive `<title>` and `<meta name="description">`, canonical URLs,
  clean URL slugs, semantic headings, internal linking
- Social sharing metadata: Open Graph (`og:title`, `og:description`, `og:image`)
- Structured data: adding **JSON-LD (`Schema.org`)** for a `LocalBusiness` or `Organization`
- Crawlability and site management files: `robots.txt` and `sitemap.xml` (crawlers only read
  `robots.txt` at the root of a domain, so on our shared course site yours is for practice)
- How `noindex` works: the course hosting blocks search engines on every live site, so Lighthouse's
  SEO score on a live URL is expected to be about 60
- **Core Web Vitals** (LCP, CLS, INP) and why performance directly affects both UX and search rank
- Practical front-end optimization: explicit image `width`/`height` (preventing CLS),
  `fetchpriority="high"` on hero images, `loading="lazy"` below the fold, WebP/AVIF sizing, and web
  font loading (`font-display: swap`)
- Measuring with Lighthouse and DevTools Network throttling

**Assignment 8:** Optimize and SEO-harden a sluggish, poorly configured business starter site
(`examples/week8/`). Add complete metadata, Open Graph tags, valid JSON-LD structured data,
`robots.txt` and `sitemap.xml`, optimize images and fonts to fix CLS and LCP, and bring Lighthouse
scores to 90+ across Performance, Accessibility, Best Practices, and SEO.

- **Measure locally:** Run `npm run build`, then `npm run preview`, and audit that local URL in an
  incognito window. On the live URL, an SEO score of about 60 is fine as long as the indexing block
  is the only failed SEO check.
- **Show your scores:** Commit a screenshot of your scores as
  `projects/week8/lighthouse-screenshot.png`, next to `index.html` (not in `public/`), so it is part
  of your PR.

**Quiz 8:**

- _Reading:_ why `loading="lazy"` should not go on the hero image
- _Your project:_ one image you optimized, and why your change makes the page load faster
- _Your project:_ your page's `<title>`, and why it would help someone choosing from a list of
  search results

---

### Week 9 (Mar 1 – Mar 5) — Production Launch, CI/CD & Pre-Launch Auditing (Bye / Catch-Up Week)

_This is a built-in bye / catch-up week (the third week from the end of the term). There is a short
lecture and a quiz, and **no weekly assignment**, so students can catch up on any missing weekly
work and get the first version of their Final Project deployed (Milestone 3)._

**Due:** Friday, March 5 _(Quiz 9 and Final Project Milestone 3)_

**Reading:**

- [MDN: Publishing Your Website](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Publishing_your_website)
- [The course's deploy workflow](.github/workflows/deploy-projects.yml) _(just skim the step names;
  the lecture walks through it)_

**Instructor example:** The complete instructor multi-page business site example
(`examples/final-project/`) is published before Week 9 starts so students have a full reference to
study during catch-up week.

**Topics (short lecture + conceptual walkthrough):**

- **Under the hood of automated deployment (CI/CD):** Conceptual walkthrough of the course's
  `.github/workflows/deploy-projects.yml` pipeline — automated quality gates (`npm ci`, `lint`,
  `format:check`, `test`, `vite build --base=...`), separate `Cache-Control` headers for hashed
  assets vs. HTML, and least-privilege deployment secrets (vs. shared FTP logins)
- **Cloud-agnostic static hosting & Infrastructure as Code (IaC):** Conceptual tour of the course's
  `infra/lib/student-hosting-stack.ts` CDK stack (private object storage behind a CDN with OAC, edge
  routing for clean URLs and `/404.html`, `X-Robots-Tag` headers) mapped to equivalent services
  across **AWS, Google Cloud, and Azure** — plus when simpler managed static hosts (GitHub Pages,
  Cloudflare Pages, Netlify) are a better fit for solo or small-business sites
- **Using AI assistance responsibly for CI/CD & hosting:** Why developers commonly delegate YAML
  workflows and IaC boilerplate to AI assistants, and what humans must still verify (no public
  storage buckets, least-privilege credentials, real build/lint gates, sensible caching, no secrets
  committed to Git)
- **Production launch fundamentals:** Custom domains, DNS records (A/CNAME), HTTPS/TLS certificates,
  and how CDNs serve static sites globally
- **Pre-launch QA & PR review checklist:** Running `npm run check`, keyboard-only navigation pass,
  axe DevTools audit, Lighthouse 90+ check across all four categories (on the local production
  build), cross-browser verification (Chromium + Firefox/Safari), and reviewing Git diffs (including
  evaluating AI code review feedback) before submitting

**Quiz 9:**

- _Reading:_ one difference between two of the ways to publish a site described in the MDN reading
- _Your test deployment:_ one check from your test deployment's GitHub Actions run, and what problem
  it would stop from reaching the live site
- _Your test deployment:_ your live test deployment URL, and which part of it would change if the
  business bought its own domain name

**Final Project Milestone 3 — Initial Structure (Test Deployment) due (Friday, Mar 5):** Scaffold
`projects/final` with your multi-page navigation shell, design tokens, and at least 2 pages visibly
styled beyond the starter. Verify deployment to CloudFront and submit the PR link and live URL on
Canvas.

---

### Week 10 (Mar 8 – Mar 12) — Developer Portfolio & Final Launch Prep

**Due:** Friday, March 12

**Reading:**

- [web.dev Learn Responsive Design: UI Patterns](https://web.dev/learn/design/ui-patterns)

**Topics:**

- What makes a strong junior web developer portfolio: live deployed projects, concise technical case
  studies (problem, layout/accessibility/performance decisions, link to code and live site), clean
  GitHub profile and READMEs
- Linking your live CloudFront projects and Final Project cleanly from one personal showcase
- Final-push Q&A and walkthrough of the instructor reference Final Project before Finals Week PR
  submission

**Assignment 9 (Web Developer Portfolio):** Build and deploy your personal **Web Developer
Portfolio** showcasing at least three projects from this course (including a featured card linking
to your live Final Project), brief technical case-study notes for each project, an accessible about
and contact section, responsive layout, and Lighthouse scores of 90+ on your local production build.

**Quiz 10:**

- _Reading:_ one way a UI pattern from the reading adapts to a small screen
- _Your portfolio:_ one part of your portfolio that changes between phone and desktop, and why you
  laid it out that way
- _Your portfolio:_ one accessibility or performance decision from a case study you wrote, and the
  reason behind it, using a reading from earlier in the term

---

### Week 11 (Mar 15 – Mar 19, Finals Week) — Final Project Review & Approval

**No new reading. No quiz.**

**Final Project Milestone 4 — Final Submission:**

- **Monday, March 15:** Open your final Pull Request with `artzte` tagged as reviewer, live
  multi-page business site deployed to CloudFront, and linked from your live Developer Portfolio.
- **Wednesday, March 17:** Instructor review comments returned on GitHub.
- **Friday, March 19:** Revisions pushed and final PR approval completed.

---

## Catalog Alignment

See the [CIS 295 Alignment Doc](alignment-doc.md) for how each week maps to the COCC course learning
outcomes and catalog content topics.
