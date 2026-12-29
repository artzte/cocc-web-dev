# CIS 295 Alignment Doc

This is the only place that records how the course lines up with the COCC catalog.

## Course Catalog

https://catalog.cocc.edu/course-outlines/cis-295/

Gain a deeper understanding of HTML (for structure) and CSS (for style) while creating multi-page
websites suitable for businesses and organizations. Explore web development's more advanced
techniques useful for improving usability and user experience. Plan and design websites for desktop
and mobile users.

| Objective | Description                                                                                                 |
| --------- | ----------------------------------------------------------------------------------------------------------- |
| CO1       | Utilize the most recent HTML elements and CSS properties to create and style webpage content.               |
| CO2       | Plan, construct, and style webpage layouts for multiple devices and users.                                  |
| CO3       | Construct website features commonly found on large website projects.                                        |
| CO4       | Integrate site management concepts such as SEO and accessibility into a website’s plan, layout, and design. |

## Catalog Content Outline Topics

| Content Outline Topic                     | Weeks                                                       |
| ----------------------------------------- | ----------------------------------------------------------- |
| Usability and user experience             | 4, 6, 10, Final                                             |
| Mobile web design                         | 3, 5, 6, Final                                              |
| Advanced HTML elements and CSS properties | 1, 2, 3, 5, 6                                               |
| Efficient HTML/CSS syntax                 | 1, 2, 7                                                     |
| CSS extension languages                   | 2 (PostCSS and Sass concepts), 7 (Tailwind CSS v4 practice) |
| Large-scale navigation menus              | 5, Final                                                    |
| Search Engine Optimization (SEO)          | 8, 9, Final                                                 |
| Designing web forms                       | 6, Final                                                    |
| Web developer’s portfolio                 | 10, 11 (Final showcase)                                     |

---

# Week 1: Modern Dev Workflow & Semantic Foundations

## Module Learning Objectives

By the end of this module you will be able to:

1. Structure a business webpage using semantic HTML5 landmarks and a valid heading hierarchy
2. Inspect HTML structure, computed styles, mobile viewports, and the Accessibility Tree using
   Browser DevTools
3. Set up the course template repository, create a branch, commit changes, and open a Pull Request
   on GitHub
4. Run the Vite starter kit, live Vitest tests, Prettier formatter, and HTML/CSS linters, and verify
   an automated CloudFront deployment

## Assessments

- Quiz 1: Semantic HTML, Git/PR workflow, push-to-deploy vs. FTP, and linting
- Assignment 1a: Create the course repository and submit its link (complete/incomplete, zero points)
- Assignment 1b: Environment setup + semantic refactor of a "div soup" business homepage fixture,
  submitted via PR with live CloudFront deployment

## Activities

- Video: Setting up GitHub, the course starter repo, and automated CloudFront deploys
- Video: Semantic HTML5 landmarks and inspecting document structure in DevTools

## Learning Materials

- [web.dev Learn HTML: Document Structure](https://web.dev/learn/html/document-structure)
- [web.dev Learn HTML: Semantic HTML](https://web.dev/learn/html/semantic-html)
- [web.dev Learn HTML: Headings and Sections](https://web.dev/learn/html/headings-and-sections)

## Course Outcomes Supported

- **CO1:** Utilize the most recent HTML elements and CSS properties to create and style webpage
  content.
- **CO4:** Integrate site management concepts such as SEO and accessibility into a website’s plan,
  layout, and design.

---

# Week 2: Modern CSS Architecture & Extension Tools

## Module Learning Objectives

By the end of this module you will be able to:

1. Organize stylesheets using CSS cascade layers (`@layer`) and low-specificity selectors
2. Define reusable design tokens (color, spacing, typography) using CSS custom properties
3. Write cleaner stylesheets using native CSS nesting, logical properties, and fluid sizing
   functions (`clamp()`, `min()`, `max()`)
4. Implement automatic light and dark theming using system color preferences
5. Explain what PostCSS does and why teams use it, how it differs from a preprocessor like Sass, and
   which of those jobs native CSS now handles

## Assessments

- Quiz 2: Cascade layers, PostCSS and Sass today, native nesting, fluid sizing, and logical
  properties
- Assignment 2: Refactor a multi-section stylesheet with `@layer`, design tokens, native nesting,
  fluid typography, and light/dark theming

## Activities

- Video: Cascade layers, custom properties, and building a lightweight design-token system
- Video: What PostCSS does, how Sass differs, and what native CSS now handles

## Learning Materials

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

## Course Outcomes Supported

- **CO1:** Utilize the most recent HTML elements and CSS properties to create and style webpage
  content.
- **CO2:** Plan, construct, and style webpage layouts for multiple devices and users.

---

# Week 3: Responsive Layout Systems: Grid, Flexbox & Container Queries

## Module Learning Objectives

By the end of this module you will be able to:

1. Combine CSS Grid (macro page layout) and Flexbox (micro component alignment) in a mobile-first
   design
2. Write mobile-first `@media` width queries with breakpoints chosen by content, and explain when to
   use `@media` vs. `@container`
3. Build component-driven responsive layouts using Container Queries (`@container`) and `subgrid`
4. Deliver responsive images using `<picture>`, `srcset`, `sizes`, and modern image formats

## Assessments

- Quiz 3: Grid vs. Flexbox, `auto-fit`/`auto-fill`, Container Queries vs. Media Queries, responsive
  images
- Assignment 3: Responsive multi-band showcase with Grid, one `@media` layout breakpoint, Flexbox, a
  container-queried card component, and responsive `<picture>` imagery

## Activities

- Video: Macro vs. micro layouts with CSS Grid, Subgrid, and DevTools layout overlays
- Video: Media queries vs. Container Queries, and responsive `<picture>` markup

## Learning Materials

- [web.dev Learn CSS: Flexbox](https://web.dev/learn/css/flexbox)
- [web.dev Learn CSS: Grid](https://web.dev/learn/css/grid)
- [web.dev Learn CSS: Container Queries](https://web.dev/learn/css/container-queries)
- [web.dev Learn Responsive Design: Media Queries](https://web.dev/learn/design/media-queries)
- [web.dev Learn Responsive Design: Macro Layouts](https://web.dev/learn/design/macro-layouts)
- [web.dev Learn Responsive Design: Micro Layouts](https://web.dev/learn/design/micro-layouts)
- [web.dev Learn Responsive Design: Responsive Images](https://web.dev/learn/design/responsive-images)
- [web.dev Learn Responsive Design: The Picture Element](https://web.dev/learn/design/picture-element)

## Course Outcomes Supported

- **CO1:** Utilize the most recent HTML elements and CSS properties to create and style webpage
  content.
- **CO2:** Plan, construct, and style webpage layouts for multiple devices and users.

---

# Week 4: Usability, UX & Web Accessibility

## Module Learning Objectives

By the end of this module you will be able to:

1. Apply core usability principles and WCAG 2.2 AA accessibility guidelines to webpage layouts
2. Verify keyboard-only navigation, focus visibility (`:focus-visible`), color contrast, and
   `prefers-reduced-motion` support
3. Apply the first rule of ARIA by preferring native semantic HTML elements
4. Audit a webpage using the DevTools Accessibility Tree, Lighthouse, axe DevTools, and manual
   keyboard testing
5. Explain how usability differs from accessibility, and run a short usability test with a real
   person
6. Define the scope, audience, and site map for a multi-page business or organization website

## Assessments

- Quiz 4: ARIA first rule, accessible vs. usable pages, alt text strategy, reduced motion, and
  manual vs. automated testing
- Assignment 4: Audit and remediate an intentionally inaccessible and hard-to-use starter site, run
  a 10-minute usability test with one person, and document the fixes and test results in the PR
  description
- Final Project Milestone 1: Proposal (`projects/final/README.md`)

## Activities

- Video: Keyboard-only walkthrough and auditing a page with DevTools and axe DevTools
- Video: Fixing real accessibility defects (landmarks, contrast, focus, reduced motion)
- Video: Scannable pages, predictable interaction, and running a quick usability test

## Learning Materials

- [Nielsen Norman Group: Usability 101: Introduction to Usability](https://www.nngroup.com/articles/usability-101-introduction-to-usability/)
- [web.dev Learn Accessibility: Content Structure](https://web.dev/learn/accessibility/structure)
- [web.dev Learn Accessibility: ARIA and HTML](https://web.dev/learn/accessibility/aria-html)
- [web.dev Learn Accessibility: Focus](https://web.dev/learn/accessibility/focus)
- [web.dev Learn Accessibility: Color and Contrast](https://web.dev/learn/accessibility/color-contrast)
- [web.dev Learn Accessibility: Animation and Motion](https://web.dev/learn/accessibility/motion)
- [web.dev Learn Accessibility: Automated Testing](https://web.dev/learn/accessibility/test-automated)
- [web.dev Learn Accessibility: Manual Testing](https://web.dev/learn/accessibility/test-manual)
- [web.dev Learn Forms: How to Test Forms for Usability](https://web.dev/learn/forms/usability-testing)

## Course Outcomes Supported

- **CO2:** Plan, construct, and style webpage layouts for multiple devices and users.
- **CO4:** Integrate site management concepts such as SEO and accessibility into a website’s plan,
  layout, and design.

---

# Week 5: Large-Scale Navigation, Browser History & Native UI Primitives

## Module Learning Objectives

By the end of this module you will be able to:

1. Design and build multi-level navigation systems for large websites (desktop menus, mobile
   drawers, breadcrumbs, footer sitemaps)
2. Explain how the browser history stack, URLs, hash fragments, and query parameters preserve user
   expectations for the Back button and bookmarks—and avoid breaking them
3. Construct accessible modals, dropdowns, and exclusive accordions using native `<dialog>`, the
   Popover API, and `<details>`/`<summary>`
4. Apply CSS Anchor Positioning, motion-safe transitions, and minimal progressive-enhancement
   JavaScript where native HTML controls need a trigger

## Assessments

- Quiz 5: Browser history stack, bookmarks and query params, native `<dialog>` vs. custom modals,
  Popover API, and `aria-current="page"`
- Assignment 5: Large-site header/footer navigation shell with Popover dropdowns, `<dialog>` mobile
  drawer, breadcrumbs, bookmarkable/Back-button-safe navigation links, and `<details name="...">`
  FAQ accordion

## Activities

- Video: Large-site navigation patterns, browser history, bookmarks, and URLs as state
- Video: Building accessible modals and popovers with `<dialog>`, `popover`, and `<details>`

## Learning Materials

- [web.dev Learn HTML: Navigation](https://web.dev/learn/html/navigation)
- [web.dev Learn HTML: Details and Summary](https://web.dev/learn/html/details)
- [web.dev Learn HTML: Dialog](https://web.dev/learn/html/dialog)
- [web.dev Learn CSS: Popover and Dialog](https://web.dev/learn/css/popover-and-dialog)
- [web.dev Learn CSS: Anchor Positioning](https://web.dev/learn/css/anchor-positioning)
- [web.dev Learn CSS: Transitions](https://web.dev/learn/css/transitions)
- [MDN: What is a URL?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL)
- [MDN: History API](https://developer.mozilla.org/en-US/docs/Web/API/History_API)

## Course Outcomes Supported

- **CO1:** Utilize the most recent HTML elements and CSS properties to create and style webpage
  content.
- **CO2:** Plan, construct, and style webpage layouts for multiple devices and users.
- **CO3:** Construct website features commonly found on large website projects.

---

# Week 6: Designing Accessible Web Forms

## Module Learning Objectives

By the end of this module you will be able to:

1. Structure accessible multi-section web forms using `<label>`, `<fieldset>`, `<legend>`, and
   appropriate HTML input types
2. Optimize mobile form usability using `inputmode`, `autocomplete`, and clear microcopy
3. Implement native HTML constraint validation and style validation states with `:user-valid` and
   `:user-invalid`
4. Test a form's submission with a real person and check which field names and values it sends

## Assessments

- Quiz 6: Form labeling, fieldsets, `:user-invalid` vs. `:invalid`, mobile ergonomics, and
  `aria-describedby`
- Assignment 6: Multi-section accessible business booking/quote form with native validation,
  responsive layout, a thank-you `<dialog>` that lists the submitted fields (script provided), and a
  short usability test

## Activities

- Video: Designing user-friendly forms for desktop and mobile
- Video: Native constraint validation, `:user-invalid`, and accessible inline error messaging

## Learning Materials

- [web.dev Learn Forms: Form Element](https://web.dev/learn/forms/form-element)
- [web.dev Learn Forms: Form Fields](https://web.dev/learn/forms/form-fields)
- [web.dev Learn Forms: Design Basics](https://web.dev/learn/forms/design-basics)
- [web.dev Learn Forms: Validation](https://web.dev/learn/forms/validation)
- [web.dev Learn Forms: Accessibility](https://web.dev/learn/forms/accessibility)
- [web.dev Learn Forms: Autofill](https://web.dev/learn/forms/autofill)
- [web.dev Learn Forms: Styling Form Controls](https://web.dev/learn/forms/styling-form-controls)

## Course Outcomes Supported

- **CO1:** Utilize the most recent HTML elements and CSS properties to create and style webpage
  content.
- **CO2:** Plan, construct, and style webpage layouts for multiple devices and users.
- **CO3:** Construct website features commonly found on large website projects.

---

# Week 7: CSS Frameworks: Tailwind CSS & Multi-Page Reuse

## Module Learning Objectives

By the end of this module you will be able to:

1. Compare utility-first frameworks (Tailwind CSS), component libraries (Bootstrap), and native CSS
   architectures
2. Configure Tailwind CSS v4 with custom brand design tokens using `@theme` inside Vite
3. Style a responsive, accessible multi-section webpage using Tailwind utility classes and state
   variants
4. Explain strategies for reusing shared headers and footers across multi-page websites
5. Produce a complete design specification (wireframes, tokens, contrast checks, nav and form plans)
   for a multi-page business site

## Assessments

- Quiz 7: Utility-first vs. semantic CSS tradeoffs, `@theme` tokens, multi-page component reuse, and
  choosing when to use a framework
- Assignment 7: Responsive business pricing and services page built with Tailwind CSS v4 and custom
  `@theme` tokens
- Final Project Milestone 2: Design Document (`projects/final/README.md`)

## Activities

- Video: Tailwind CSS v4 with Vite and `@theme` customization
- Video: Sharing navigation and footers across multi-page sites without copy-paste drift

## Learning Materials

- [Tailwind CSS Documentation: Styling with Utility Classes](https://tailwindcss.com/docs/styling-with-utility-classes)
- [Tailwind CSS Documentation: Responsive Design](https://tailwindcss.com/docs/responsive-design)
- [Tailwind CSS Documentation: Theme Variables](https://tailwindcss.com/docs/theme)
- [MDN: Using Custom Elements](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements)

## Course Outcomes Supported

- **CO1:** Utilize the most recent HTML elements and CSS properties to create and style webpage
  content.
- **CO2:** Plan, construct, and style webpage layouts for multiple devices and users.
- **CO3:** Construct website features commonly found on large website projects.

---

# Week 8: SEO, Performance & Site Management

## Module Learning Objectives

By the end of this module you will be able to:

1. Configure technical and social SEO metadata (`<title>`, meta descriptions, canonical links, Open
   Graph tags)
2. Author valid JSON-LD structured data (`Schema.org`) plus `robots.txt` and `sitemap.xml`
3. Diagnose and improve Core Web Vitals (LCP and CLS) by optimizing images, lazy loading, and web
   fonts

## Assessments

- Quiz 8: Core Web Vitals (LCP/CLS), hero image loading strategy, JSON-LD, `robots.txt` vs.
  `sitemap.xml`, and semantic SEO
- Assignment 8: SEO and performance remediation of a starter business site to Lighthouse 90+ across
  all categories, measured on the local production build, with `lighthouse-screenshot.png` in the PR

## Activities

- Video: Technical SEO, Open Graph previews, and JSON-LD for local businesses
- Video: Reading Lighthouse reports and fixing LCP and CLS in DevTools

## Learning Materials

- [web.dev Learn HTML: Metadata](https://web.dev/learn/html/metadata)
- [web.dev Learn Performance: Why Speed Matters](https://web.dev/learn/performance/why-speed-matters)
- [web.dev Learn Performance: General HTML Performance](https://web.dev/learn/performance/general-html-performance)
- [web.dev Learn Performance: Image Performance](https://web.dev/learn/performance/image-performance)
- [web.dev Learn Performance: Lazy-Load Images and Iframes](https://web.dev/learn/performance/lazy-load-images-and-iframe-elements)
- [web.dev Learn Performance: Optimize Web Fonts](https://web.dev/learn/performance/optimize-web-fonts)
- [Google Search Central: SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

## Course Outcomes Supported

- **CO3:** Construct website features commonly found on large website projects.
- **CO4:** Integrate site management concepts such as SEO and accessibility into a website’s plan,
  layout, and design.

---

# Week 9: Production Launch, CI/CD & Pre-Launch Auditing (Bye / Catch-Up Week)

## Module Learning Objectives

By the end of this module you will be able to:

1. Explain conceptually how an automated CI/CD build-and-deploy pipeline (checks, tests, build,
   cache headers, scoped secrets) ships a static website safely
2. Identify the core cloud-agnostic building blocks of static web hosting (private object storage,
   CDN/HTTPS, edge routing, DNS, and Infrastructure as Code across AWS, Google Cloud, Azure, and
   managed hosts) and verify AI-assisted CI/CD or hosting configs for common mistakes
3. Execute a complete pre-launch QA pass covering HTML/CSS validation, keyboard accessibility, axe
   DevTools, Lighthouse on the local production build, and cross-browser verification
4. Review a Pull Request diff (including evaluating adversarial AI code review feedback) before
   shipping
5. Scaffold and deploy the initial multi-page structure of the Final Project to CloudFront

## Assessments

- Quiz 9: Automated CI/CD gates, caching strategies, cloud-agnostic static hosting & IaC concepts,
  DNS/HTTPS, pre-launch QA, and diff review
- Final Project Milestone 3: Initial Structure & Test Deployment (live CloudFront URL)
- _No weekly assignment (built-in catch-up week, third week from the end of the term)_

## Activities

- Video: Under the hood — conceptual tour of GitHub Actions CI/CD, IaC hosting (AWS/GCP/Azure &
  managed static hosts), DNS, and HTTPS
- Video: Walkthrough of the instructor reference Final Project and full pre-launch audit pass

## Learning Materials

- [MDN: Publishing Your Website](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Publishing_your_website)
- Course pipeline & hosting reference files (`.github/workflows/deploy-projects.yml`,
  `infra/lib/student-hosting-stack.ts`)
- Instructor reference Final Project (`examples/final-project/`)

## Course Outcomes Supported

- **CO2:** Plan, construct, and style webpage layouts for multiple devices and users.
- **CO4:** Integrate site management concepts such as SEO and accessibility into a website’s plan,
  layout, and design.

---

# Week 10: Developer Portfolio & Final Launch Prep

## Module Learning Objectives

By the end of this module you will be able to:

1. Plan, design, and deploy a personal web developer portfolio highlighting live projects and
   concise technical case studies
2. Present layout, accessibility, and performance decisions clearly in project documentation and
   READMEs

## Assessments

- Quiz 10: Technical case studies, documenting accessibility/performance decisions, and final launch
  verification
- Assignment 9: Personal Web Developer Portfolio deployed to CloudFront, linking live course
  projects (including the Final Project), with Lighthouse 90+ on the local production build

## Activities

- Video: Designing a focused junior web developer portfolio and writing strong READMEs/case studies

## Learning Materials

- [web.dev Learn Responsive Design: UI Patterns](https://web.dev/learn/design/ui-patterns)

## Course Outcomes Supported

- **CO2:** Plan, construct, and style webpage layouts for multiple devices and users.
- **CO4:** Integrate site management concepts such as SEO and accessibility into a website’s plan,
  layout, and design.

---

# Week 11: Final Project Review & Approval (Finals Week)

## Module Learning Objectives

By the end of this module you will be able to:

1. Deliver a production-ready, accessible, responsive, SEO-hardened multi-page business website
   showcased from a live developer portfolio
2. Respond to Pull Request code review feedback cleanly and iteratively before final approval

## Assessments

- Final Project Milestone 4: Initial PR due Monday, March 15; instructor review returned Wednesday,
  March 17; final fixes and PR approval by Friday, March 19

## Activities

- Structured GitHub Pull Request code review and revision cycle

## Learning Materials

- No new reading

## Course Outcomes Supported

- **CO1, CO2, CO3, CO4** (all four course outcomes demonstrated in the capstone website)
