# CIS 295 — Course Development

## What This Is

Course materials for CIS 295 (Web Development II) at Central Oregon Community College, Winter 2027
(January 4 – March 19, 2027; 11 weeks including Finals Week).

See `course-outline.md` for the full 11-week outline and `alignment-doc.md` for the week-by-week
outcome alignment map. Alignment is recorded only in `alignment-doc.md`: don't add outcome or topic
mapping tables to the outline. The outcome lists in the weekly overview pages are copied from it.

## Course Catalog Description

This outline must fulfill the information
[published in the COCC catalog](https://catalog.cocc.edu/course-outlines/cis-295/).

### Course Description

Gain a deeper understanding of HTML (for structure) and CSS (for style) while creating multi-page
websites suitable for businesses and organizations. Explore web development's more advanced
techniques useful for improving usability and user experience. Plan and design websites for desktop
and mobile users.

- **Credits:** 4 (50 contact hours: 30 lecture / 20 other)
- **Recommended preparation:** [CIS 195](https://catalog.cocc.edu/course-outlines/cis-195/) (Web
  Development I)

### Course Learning Outcomes

1. Utilize the most recent HTML elements and CSS properties to create and style webpage content.
2. Plan, construct, and style webpage layouts for multiple devices and users.
3. Construct website features commonly found on large website projects.
4. Integrate site management concepts such as SEO and accessibility into a website’s plan, layout,
   and design.

### Content Outline

- Usability and user experience
- Mobile web design
- Advanced HTML elements and CSS properties
- Efficient HTML/CSS syntax
- CSS extension languages
- Large-scale navigation menus
- Search Engine Optimization (SEO)
- Designing web forms
- Web developer’s portfolio

## Primary Readings and Reference Backbone

There is no paid textbook. Assigned readings come from Google's free
[web.dev Learn](https://web.dev/learn) series, supplemented by
[MDN Web Docs](https://developer.mozilla.org/), official documentation (such as Tailwind CSS,
PostCSS, and Google Search Central), and one Nielsen Norman Group usability article.

### Linking to Readings

These rules apply to **all Markdown in this repo** (lectures, modules, quizzes, weekly readings,
examples, docs):

- Every reference to a `web.dev` Learn module or MDN article MUST be a working Markdown link with
  the full series and module title as the link text—no short forms like "Learn CSS Ch3". For
  example: `[web.dev Learn CSS: Container Queries](https://web.dev/learn/css/container-queries)`.
- Keep links strictly to verified URLs from the list below (or verified official MDN / Tailwind /
  Google Search Central URLs).

#### web.dev Learn HTML

- [web.dev Learn HTML: Document Structure](https://web.dev/learn/html/document-structure)
- [web.dev Learn HTML: Metadata](https://web.dev/learn/html/metadata)
- [web.dev Learn HTML: Semantic HTML](https://web.dev/learn/html/semantic-html)
- [web.dev Learn HTML: Headings and Sections](https://web.dev/learn/html/headings-and-sections)
- [web.dev Learn HTML: Navigation](https://web.dev/learn/html/navigation)
- [web.dev Learn HTML: Forms](https://web.dev/learn/html/forms)
- [web.dev Learn HTML: Images](https://web.dev/learn/html/images)
- [web.dev Learn HTML: Focus](https://web.dev/learn/html/focus)
- [web.dev Learn HTML: Details and Summary](https://web.dev/learn/html/details)
- [web.dev Learn HTML: Dialog](https://web.dev/learn/html/dialog)

#### web.dev Learn CSS

- [web.dev Learn CSS: The Cascade](https://web.dev/learn/css/the-cascade)
- [web.dev Learn CSS: Specificity](https://web.dev/learn/css/specificity)
- [web.dev Learn CSS: Nesting](https://web.dev/learn/css/nesting)
- [web.dev Learn CSS: Custom Properties](https://web.dev/learn/css/custom-properties)
- [web.dev Learn CSS: Functions](https://web.dev/learn/css/functions)
- [web.dev Learn CSS: Logical Properties](https://web.dev/learn/css/logical-properties)
- [web.dev Learn CSS: Flexbox](https://web.dev/learn/css/flexbox)
- [web.dev Learn CSS: Grid](https://web.dev/learn/css/grid)
- [web.dev Learn CSS: Container Queries](https://web.dev/learn/css/container-queries)
- [web.dev Learn CSS: Focus](https://web.dev/learn/css/focus)
- [web.dev Learn CSS: Popover and Dialog](https://web.dev/learn/css/popover-and-dialog)
- [web.dev Learn CSS: Anchor Positioning](https://web.dev/learn/css/anchor-positioning)
- [web.dev Learn CSS: Transitions](https://web.dev/learn/css/transitions)

#### web.dev Learn Responsive Design

- [web.dev Learn Responsive Design: Media Queries](https://web.dev/learn/design/media-queries)
- [web.dev Learn Responsive Design: Macro Layouts](https://web.dev/learn/design/macro-layouts)
- [web.dev Learn Responsive Design: Micro Layouts](https://web.dev/learn/design/micro-layouts)
- [web.dev Learn Responsive Design: Typography](https://web.dev/learn/design/typography)
- [web.dev Learn Responsive Design: Responsive Images](https://web.dev/learn/design/responsive-images)
- [web.dev Learn Responsive Design: The Picture Element](https://web.dev/learn/design/picture-element)
- [web.dev Learn Responsive Design: Theming](https://web.dev/learn/design/theming)
- [web.dev Learn Responsive Design: Accessibility](https://web.dev/learn/design/accessibility)
- [web.dev Learn Responsive Design: UI Patterns](https://web.dev/learn/design/ui-patterns)

#### web.dev Learn Accessibility

- [web.dev Learn Accessibility: Why Accessibility](https://web.dev/learn/accessibility/why)
- [web.dev Learn Accessibility: ARIA and HTML](https://web.dev/learn/accessibility/aria-html)
- [web.dev Learn Accessibility: Content Structure](https://web.dev/learn/accessibility/structure)
- [web.dev Learn Accessibility: Focus](https://web.dev/learn/accessibility/focus)
- [web.dev Learn Accessibility: Images](https://web.dev/learn/accessibility/images)
- [web.dev Learn Accessibility: Color and Contrast](https://web.dev/learn/accessibility/color-contrast)
- [web.dev Learn Accessibility: Animation and Motion](https://web.dev/learn/accessibility/motion)
- [web.dev Learn Accessibility: Forms](https://web.dev/learn/accessibility/forms)
- [web.dev Learn Accessibility: Automated Testing](https://web.dev/learn/accessibility/test-automated)
- [web.dev Learn Accessibility: Manual Testing](https://web.dev/learn/accessibility/test-manual)

#### web.dev Learn Forms

- [web.dev Learn Forms: Form Element](https://web.dev/learn/forms/form-element)
- [web.dev Learn Forms: Form Fields](https://web.dev/learn/forms/form-fields)
- [web.dev Learn Forms: Autofill](https://web.dev/learn/forms/autofill)
- [web.dev Learn Forms: Validation](https://web.dev/learn/forms/validation)
- [web.dev Learn Forms: Design Basics](https://web.dev/learn/forms/design-basics)
- [web.dev Learn Forms: Accessibility](https://web.dev/learn/forms/accessibility)
- [web.dev Learn Forms: Styling Form Controls](https://web.dev/learn/forms/styling-form-controls)
- [web.dev Learn Forms: How to Test Forms for Usability](https://web.dev/learn/forms/usability-testing)

#### web.dev Learn Performance

- [web.dev Learn Performance: Why Speed Matters](https://web.dev/learn/performance/why-speed-matters)
- [web.dev Learn Performance: General HTML Performance](https://web.dev/learn/performance/general-html-performance)
- [web.dev Learn Performance: Image Performance](https://web.dev/learn/performance/image-performance)
- [web.dev Learn Performance: Optimize Web Fonts](https://web.dev/learn/performance/optimize-web-fonts)
- [web.dev Learn Performance: Lazy-Load Images and Iframes](https://web.dev/learn/performance/lazy-load-images-and-iframe-elements)

#### Other Approved Readings

- [Nielsen Norman Group: Usability 101: Introduction to Usability](https://www.nngroup.com/articles/usability-101-introduction-to-usability/)
- [Tailwind CSS Documentation: Compatibility](https://tailwindcss.com/docs/compatibility)
- [PostCSS: Official Site](https://postcss.org/)

## Key Decisions

### Pedagogical Approach

- **Modern native HTML & CSS first.** Teach current web platform capabilities—semantic landmarks,
  CSS custom properties, `@layer`, native nesting, Grid/Subgrid, Container Queries, `<dialog>`,
  Popover API, `<details name="...">`, and native form validation—rather than workarounds left over
  from older curricula.
- **No overlap with CIS 133JS.** CIS 133JS is a separate 4-credit course requiring CIS 122. CIS 295
  only recommends CIS 195. Keep JavaScript minimal and strictly progressive-enhancement (for
  example, calling `dialog.showModal()` or toggling a mobile drawer when needed), never assuming
  prior programming coursework.
- **Modern CSS extension languages & frameworks.** In Week 2, focus on PostCSS (what it does and why
  teams use it), with Sass mentioned briefly as the classic preprocessor example. Keep it to
  concepts, with no separate exercise. Give students one hands-on week with **Tailwind CSS v4** in
  Week 7 alongside shared multi-page layout patterns. The Final Project uses native browser CSS
  only: no Tailwind or other CSS frameworks.
- **Version control and automated deployment replace FTP.** Git/GitHub PR workflows and automated
  deploys to CloudFront via GitHub Actions start in Week 1. Mention SFTP briefly as legacy shared
  hosting context only.
- **Respect browser navigation, URLs, and history.** Teach how the browser history stack, URL paths,
  hash fragments, and query parameters uphold user expectations—hitting Back should restore the
  prior view, and opening a bookmark should restore the bookmarked view. Emphasize never breaking
  browser navigation with fake links or un-addressable view state.
- **Accessibility and performance are engineering disciplines, not checklists.** DevTools (Grid/Flex
  overlays, Accessibility Tree, Lighthouse, Network throttling) and axe DevTools are woven across
  the term.

### Student Background & Onboarding

- Recommended prep is CIS 195 (basic HTML/CSS, folder/file management, publishing pages). Do not
  assume CLI fluency, WSL, `nodenv`, or programming background.
- **Low-friction Week 1 path:** Use HTTPS Git in VS Code's integrated terminal (browser sign-in, no
  SSH keys, WSL, or `nodenv` required) and standard cross-platform Node LTS. On Windows, install Git
  and Node with `winget` and use Git Bash as VS Code's default terminal. Students use the Git
  command line: write Git steps as commands, and don't mention or recommend Git GUI clients. VS
  Code's own Source Control panel is allowed but not taught. Students open the repo root in VS Code
  and install the recommended Prettier extension, which formats on save.
- **Week 1 has two parts.** Assignment 1a (create the repo, add `artzte`, submit the link; browser
  only, zero points) is due Wednesday, January 6 so the instructor can set up credentials.
  Assignment 1b (tool setup and semantic refactor) is the graded one.
- Keep the Git loop small and consistent every week: `pull main` -> `branch` ->
  `npm run weekly:create weekN` -> `commit` -> `push` -> `open PR` (with `artzte` as reviewer).

### Student Workload

- Plan for about **11 hours of student work per week in total**: lectures, readings, the quiz, the
  assignment, the weekly discussion (about 30 minutes), and Final Project work combined.
- This comes from the
  [COCC Credit Hour Policy](https://cocc.edu/policies/general-policy-manual/academic/credit_hour_policy),
  which expects about 30 hours of student work per credit each quarter (for lecture courses, 10–12
  contact hours plus at least 20 hours outside class). For 4 credits, that is about 120 hours over
  11 weeks.
- Check new readings and assignments against that weekly total. When adding work to a week, say what
  it does to the total.

### Starter Kit & Tooling

- **Vite** (multi-page HTML dev server + build, near-zero config) + **Vitest** (`jsdom`) for live
  DOM/HTML/CSS tests via `npm run test:watch`
- **Prettier** (consistent formatting) + lightweight HTML/CSS linting (`html-validate`, `stylelint`)
- **GitHub Actions -> AWS CloudFront** course hosting (live preview URL for every student)
- **Private weekly addresses:** Weekly projects deploy to `/<slug>/weekN-<code>/`, with a different
  code per project; portfolio and final use plain addresses. The class homepage links only to
  portfolios. Never print or link a guessable weekly address, and don't have students link weekly
  work from their portfolio before Assignment 9 (Week 10).
- **Tailwind CSS v4** (`@tailwindcss/vite`) introduced in Week 7; pure modern native CSS in Weeks
  1–6
- **CSS reset:** `starter/src/styles/reset.css` is linked before `main.css`, and its rules sit in
  `@layer reset` so students' layered CSS can override them. Fixture pages that replace `index.html`
  need to link it too, except Week 2, where students add the link themselves.
- Standard scripts from Day 1: `npm run dev`, `npm run test:watch`, `npm test`, `npm run build`,
  `npm run lint`, `npm run format`, `npm run check`

### Assessment & AI Policy

- **Grading weights:** Weekly Quizzes 15% (10 short-essay quizzes), Weekly Assignments 35% (9 weekly
  assignments across the term), Weekly Discussions 10% (Weeks 1–9), Final Project 40% (4 equal
  milestones). No midterm or final exam.
- **Canvas setup:** `canvas-setup.md` holds the instructor's Canvas settings. Update it when grade
  weights, dropped grades, due dates, or quiz settings change.
- **Due dates:** Quizzes and weekly assignments are due Friday at 11:59 PM of their own week (the
  only exception is Assignment 1a). The instructor publishes each new week's module by 11:59 PM the
  Friday before.
- **Weekly discussions:** Held in the class Teams channel and graded by hand in Canvas (nothing to
  submit there). The post is due Friday and the reply the following Monday, both at 11:59 PM
  (Tuesday, January 19 for Week 2). Worth 5 points: 3 for the post, 2 for the reply.
- **Pull request questions:** The instructor sometimes asks a student to explain a choice in their
  code. Students answer on the PR, in their own words and without AI, by the following Friday. The
  assignment grade waits for the answer.
- **Built-in catch-up / bye week (Week 9):** The third week from the end of the term has a lecture
  and quiz but no weekly assignment, so students can catch up on prior work and deploy the first
  version of the Final Project (Milestone 3).
- **Dropped grades:** Each student's lowest quiz, weekly assignment, and discussion grades are
  dropped automatically. All four Final Project milestones are required and never dropped.
- **Late work:** Quizzes and assignments are accepted without penalty through Friday, March 12 (the
  end of Week 10, before Finals Week). Late discussion posts and replies earn no credit.
- **Student AI policy:** Students may not use GenAI to produce assignments, quizzes, the final
  project, discussion posts and replies, or answers to pull request questions. Two explicit
  exceptions: (1) troubleshooting local IT/environment setup issues (Git, Node, VS Code), and (2)
  using **any AI agent to perform an adversarial code/PR review** (pointing out logical flaws,
  HTML/CSS/accessibility issues, and syntax problems without providing full rewrites). Include the
  suggested review prompt in the syllabus and README, plus full transparency on instructor use of AI
  to draft course materials.

### Final Project & Portfolio

- **Final Project (40% of grade, 4 milestones):** A complete, responsive, accessible, SEO-ready
  **multi-page business or organization website** (at least 4 distinct pages), deployed to
  CloudFront.
  - Milestone 1 (Week 4, due Fri Jan 29): Proposal (`projects/final/README.md`)
  - Milestone 2 (Week 7, due Fri Feb 19): Design Document (site map, wireframes, design tokens,
    contrast audit, form spec)
  - Milestone 3 (Week 9, due Fri Mar 5): Initial Structure & Test Deployment (live CloudFront URL)
  - Milestone 4 (Week 11, Finals Week): Initial PR Mon Mar 15 -> comments Wed Mar 17 -> approval Fri
    Mar 19
- **Developer Portfolio (Week 10):** Built and deployed as the student's personal showcase linking
  their live CloudFront business site and selected weekly projects, fulfilling the catalog's "Web
  developer's portfolio" requirement cleanly without crowding the business-site capstone.

## Authoring Conventions for Weekly Content

Follow the same repo layout and authoring conventions established in `cocc-js`:

### Weekly Module Layout

Each week has a `modules/weekN/` folder with an overview, module lecture page(s), a quiz, an
assignment, and (Weeks 1–9) a discussion prompt. Matching lecture guides go in `lectures/`, starter
fixtures and DevTools examples go in `examples/`, and reading summaries go in
`weekly-readings/week-NN.md`. Do not commit generated `.html`, `.pdf`, or `.qti.zip` build outputs
from Kerplunk.

`modules/start-here/` is the orientation module students see before Week 1. Its numbered pages are
in Canvas order. It links to `modules/syllabus/syllabus.md` rather than copying it, so check it when
due dates, course structure, or contact policy change.

### Page Titles

- In the main title of every page in `modules/`, `lectures/`, `weekly-readings/`, and `examples/`,
  use initial caps before the colon and sentence case after it:
  `Week 1 Assignment 1b: Environment setup & semantic refactor`.
- After the colon, capitalize only the first word, plus proper nouns and acronyms (CSS, GitHub,
  Lighthouse). The course name, Web Development II, keeps its capitals.
- A title with no colon uses initial caps: `Meet Your Instructor`.
- When a link uses a page's title as its text, match that capitalization.

### Quizzes

- Three short-essay questions, all conceptual and all from that week's required readings. Word them
  as short "why" or "what would happen if" situations rather than definitions.
- Don't ask about the student's own project code. The weekly Teams discussion covers that.
- Each question asks for **one thing**: one definition, one comparison, or one explanation in the
  student's own words.
- Do not stack sub-questions. If a reading lists several items, ask for **one**.
- Avoid trivia and predict-the-output puzzles; point students back to the linked reading ("as
  discussed in [reading link]").
- Never base a question on an optional reading, and check that the linked reading covers the
  concept.
- Canvas time limit: 30 minutes. Set the due date to Friday at 11:59 PM, but set **Available Until**
  to Saturday, March 13 at 12:30 AM. That's just after the late-work cutoff (Friday, March 12), so a
  student who starts late that night still gets the full 30 minutes. Canvas submits a quiz
  automatically at Available Until, even if the student has time left.

### Discussions

- Ask for one thing the student learned, tied to a short snippet or screenshot from their own work
  that week. Suggest a few places to look, drawn from the week's topics.
- Follow the layout of `modules/week1/week1-discussion.md`, with that week's dates.
- Every discussion page includes the link to the class Teams channel right after the introduction.
  Copy that line from `modules/week1/week1-discussion.md`.

### Assignments

- **Keep the scope small and focused** on the week's concept. Leave out stretch requirements and
  long reflection essays (quizzes cover reflection).
- **Hand over the busywork.** Put sample copy, images, and messy starter HTML/CSS fixtures in
  `examples/` so students spend their time practicing the target skill, not inventing placeholder
  paragraphs.
- **Accept more than one valid implementation** where appropriate (e.g., CSS Grid track sizing
  choices, semantic structure variations that still pass accessibility checks).
- **Provide the tests.** Print a complete test file and tell students to replace the contents of
  `test/starter.test.js` with it, unedited. The tests must not reject correct work, and the
  instructions should say that passing is the minimum, not the grade. Week 7 needs its own tests
  because a Tailwind stylesheet fails the starter's `@layer` check. The Final Project is not graded
  with tests, but students keep the starter test in place because deployment runs it.
- **Write requirements as nested bullet lists**, not dense paragraphs.
- Standard submission loop: switch to `main` and pull latest (so prior merged PRs are included),
  create a branch, scaffold via `npm run weekly:create weekN` (preferred; never tell students to
  manually copy `starter/`), run `npm run dev` alongside `npm run test:watch` (in a second terminal
  tab so tests update live as students make changes), run `npm run format` and `npm run check`, open
  PR with **artzte** as reviewer, submit the PR URL and the weekly project's private address (from
  the deploy run's **Summary** tab) on Canvas. Present weekly CLI commands in a commented fenced
  code block rather than mixed into an ordered list.

### HTML & CSS Style in Examples and Solutions

- Semantic HTML first (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`,
  `<footer>`, single `<h1>` per page, proper heading order).
- Prefer native interactive elements (`<button>`, `<a>`, `<dialog>`, `<details>`, `popover`) over
  `<div>` click handlers and unnecessary ARIA.
- Use CSS custom properties for tokens, `@layer` for cascade organization, logical properties where
  helpful, and `:focus-visible` for keyboard focus styling.
- Respect `prefers-reduced-motion` and `prefers-color-scheme`.

### Voice

- Write in a plain, direct, first-person instructor voice ("my preferred approach is…"). Go easy on
  bold text and marketing language.
- Keep instructions short and practical. A photographed pencil sketch linked in the README is a
  perfectly good wireframe.
