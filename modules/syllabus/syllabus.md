# Syllabus: CIS 295 Web Development II

This is an online class.

## Instructor

Eric Artzt

- Office hours: Each week @ 8am via [Zoom](https://cocc.zoom.us/j/97969291560), or contact me to
  schedule time on Teams, Zoom, or in-person at Pioneer Hall.
- Contact: [eartzt2@cocc.edu](mailto:eartzt2@cocc.edu)

## Class Information

- **Course Title:** Web Development II
- **Course Number:** CIS 295
- **Recommended Preparation:** [CIS 195](https://catalog.cocc.edu/course-outlines/cis-195/) (Web
  Development I) — basic HTML, CSS, multi-page linking, and folder/file management
- **Credits:** 4
- **Class Dates:** Winter 2027; January 4, 2027 – March 19, 2027
- **Class Meeting Times:** Asynchronous/online. Reach out to [Eric](mailto:eartzt2@cocc.edu) to
  schedule 1:1 time.
- **Class Location:** [COCC Canvas](https://cocc.instructure.com/)
- **Teams channel:**
  [Link to Teams channel](https://teams.cloud.microsoft/l/channel/19%3A7iz-RJE861dtHBohCScvZRuWQJJAn8iYAT6GEcus-oI1%40thread.tacv2/General?groupId=a6a4581c-9a5e-419d-9094-ccefbc2c7df6&tenantId=d5f3ed93-593e-45d4-bfae-81d1e66f11a9)

## Course Description

Gain a deeper understanding of HTML (for structure) and CSS (for style) while creating multi-page
websites suitable for businesses and organizations. Explore web development's more advanced
techniques useful for improving usability and user experience. Plan and design websites for desktop
and mobile users.

## Course Learning Outcomes

1. Utilize the most recent HTML elements and CSS properties to create and style webpage content.
2. Plan, construct, and style webpage layouts for multiple devices and users.
3. Construct website features commonly found on large website projects.
4. Integrate site management concepts such as SEO and accessibility into a website’s plan, layout,
   and design.

## Instructional Methods

I will post weekly lecture video(s) and guided examples at the top of each Canvas module.

In addition to watching the lectures and completing the weekly assignments and quizzes, please reach
out if you want to talk through a layout problem, debug CSS in DevTools together, or review your
final project plan.

## Communication and Timelines

Email is the preferred communication channel for anything that cannot be handled via GitHub Pull
Request comments. Weekly class discussions happen in our Microsoft Teams channel. Find me at
[eartzt2@cocc.edu](mailto:eartzt2@cocc.edu).

- I will answer emails within 24 hours on weekdays.
- I will publish each new week's module by 11:59 PM on the Friday before that week starts.
- I will review and grade assignments within three business days of submission, unless I'm waiting
  for your answer to a question on your pull request.
- I will grade each week's discussion after Monday's reply deadline.

## Class Materials

- **Primary Readings:** Google's free [web.dev Learn](https://web.dev/learn) series (_Learn HTML_,
  _Learn CSS_, _Learn Responsive Design_, _Learn Accessibility_, _Learn Forms_, and _Learn
  Performance_), supplemented by [MDN Web Docs](https://developer.mozilla.org/),
  [Tailwind CSS Docs](https://tailwindcss.com/docs), the
  [Google Search Central SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide),
  and one Nielsen Norman Group article on usability.
- **Cost:** Free online; no textbook purchase required.
- **Course Template Repository:**
  [https://github.com/artzte/cocc-web-dev](https://github.com/artzte/cocc-web-dev)

## Technology

This class is delivered through COCC's learning management system (LMS),
[Canvas](https://cocc.instructure.com/). Institutional LMS policies and statements are on the
[COCC Technology Skills and Requirements](https://www.cocc.edu/departments/elearning/academic_technology/technology-skills-and-requirements.aspx)
page.

Additionally, you will need:

- A computer capable of running [Visual Studio Code](https://code.visualstudio.com/),
  [Node.js (LTS)](https://nodejs.org/en), and recent versions of Chrome plus at least one other
  browser (Firefox or Safari).
- A GitHub account with private repositories. Apply for
  [GitHub Education benefits](https://github.com/settings/education/benefits) using your COCC email
  early in Week 1. For digital accessibility information, see
  [GitHub Education accessibility conformance](https://accessibility.github.com/conformance/github-education/).
- [Git](https://git-scm.com/downloads) used from the command line in VS Code's integrated terminal
  (Week 1 includes a setup walkthrough video). Please don't use a separate Git app.

## Technology Assistance

- For Canvas assistance, contact 24/7 Canvas support by
  [live chat](https://cases.canvaslms.com/liveagentchat?chattype=student&sfid=001A000000YOAAvIAP) or
  Support Hotline: 1-833-209-6113.
- For online class assistance, visit the
  [Self Help Resources page](https://www.cocc.edu/departments/elearning/student-online-resources/default.aspx).
- For technology support (login, password reset, username, etc.), visit the
  [Student Technical Support page](https://www.cocc.edu/departments/its/student-tech-support/).
- For technology lending, visit the
  [Library Technology Lending page](https://guides.cocc.edu/technology).
- For individual assistance, visit a campus Computer Lab, email
  [techhelp@cocc.edu](mailto:techhelp@cocc.edu), or call 541-383-7716.

## Class Topics and Schedule (Winter 2027)

- **Week 1 (Jan 4–8) — Modern Dev Workflow & Semantic Foundations** — Semantic HTML5 landmarks,
  DevTools basics, Git/GitHub PR workflow, Vite starter kit, automated CloudFront deployment;
  _Assignment 1a (repository link) due Wed, Jan 6_
- **Week 2 (Jan 11–15) — Modern CSS Architecture & Extension Tools** — `@layer`, CSS custom
  properties (design tokens), native nesting, `clamp()`, logical properties, PostCSS and Sass
  concepts
- **Week 3 (Jan 19–22) — Responsive Layout Systems** — Flexbox, CSS Grid, Subgrid, media queries,
  Container Queries, responsive `<picture>` media _(four-day week: COCC is closed Monday, Jan 18 for
  MLK Day)_
- **Week 4 (Jan 25–29) — Usability, UX & Web Accessibility** — Usability principles, a quick
  usability test with a real person, WCAG 2.2 AA, keyboard navigation, focus states, color contrast,
  `prefers-reduced-motion`, DevTools Accessibility Tree & axe audits; _Final Project Milestone 1
  (Proposal) due Fri, Jan 29_
- **Week 5 (Feb 1–5) — Large-Scale Navigation, Browser History & Native UI Primitives** —
  Multi-level nav, breadcrumbs, footer sitemaps, browser history/URLs/query params & bookmarks,
  `<dialog>`, Popover API, `<details name="...">`, minimal progressive JS
- **Week 6 (Feb 8–12) — Designing Accessible Web Forms** — Semantic labels/fieldsets, mobile
  `inputmode`/`autocomplete`, native validation (`:user-valid`/`:user-invalid`), accessible error
  states, usability-testing your form
- **Week 7 (Feb 15–19) — CSS Frameworks: Tailwind CSS & Multi-Page Reuse** — Tailwind CSS v4 with
  `@theme` in Vite, framework tradeoffs, avoiding header/footer copy-paste drift across multi-page
  sites; _Final Project Milestone 2 (Design Document) due Fri, Feb 19_
- **Week 8 (Feb 22–26) — SEO, Performance & Site Management** — Metadata, Open Graph, JSON-LD
  (`Schema.org`), `robots.txt`/`sitemap.xml`, Core Web Vitals (LCP/CLS), Lighthouse audits
- **Week 9 (Mar 1–5) — Production Launch, CI/CD & Pre-Launch Auditing (Bye / Catch-Up Week)** —
  Short conceptual lecture on CI/CD pipelines, cloud-agnostic static hosting & IaC
  (AWS/GCP/Azure/managed hosts), DNS/HTTPS, and pre-launch QA plus Quiz 9; **no weekly assignment**
  so you can catch up on missing work; _Final Project Milestone 3 (Initial Structure & Test Deploy)
  due Fri, Mar 5_
- **Week 10 (Mar 8–12) — Developer Portfolio & Final Launch Prep** — Personal web developer
  portfolio with technical case studies linking your live Final Project and course work
- **Week 11 (Mar 15–19, Finals Week) — Final Project Review & Approval** — _Final Project Milestone
  4: Initial PR Mon Mar 15 -> review comments Wed Mar 17 -> PR approval Fri Mar 19_

### Due Dates for Major Graded Work

- Weekly quizzes and assignments are due **Friday at 11:59 PM** of their own week.
- Each quiz has three short-essay questions about that week's reading.
- You have **30 minutes** for a quiz once you start it. Friday is the due date, not a cutoff: if you
  start late Friday night, you still get your full 30 minutes. If you have an approved accommodation
  for extended time, let me know in Week 1 so I can set it up in Canvas.
- Weekly discussions (Weeks 1–9) have two deadlines: your post is due **Friday at 11:59 PM**, and
  your reply to a classmate is due the following **Monday at 11:59 PM**. Your Week 2 reply is due
  **Tuesday, January 19** instead, because of MLK Day.
- **One exception in Week 1:** Assignment 1a (create your course repository and submit its link) is
  due **Wednesday, January 6 at 11:59 PM**, so I can set up your site hosting. It is
  complete/incomplete and worth zero points. Missing it doesn't cost you any points, but your live
  site may not be ready by Friday.
- Final Project milestones:
  - **Week 4 (Fri, Jan 29):** Proposal (`projects/final/README.md`)
  - **Week 7 (Fri, Feb 19):** Design Document (wireframes, tokens, contrast audit, nav & form plan)
  - **Week 9 (Fri, Mar 5):** Initial Structure & Test Deployment (live CloudFront URL)
  - **Week 11 (Finals Week):** Initial PR Mon, Mar 15; review comments Wed, Mar 17; final approval
    Fri, Mar 19

### Final Exam

There is no traditional midterm or final exam. Your Final Project review and approval during Finals
Week serves as the final assessment.

## Grading and Assignments

### Grading Standard

I am committed to your success in this course. Keep up with the weekly quizzes and assignments and
reach out whenever you hit a snag. I will accept, and will not penalize, late quizzes and weekly
assignments through Friday, March 12 (before Finals Week)—though getting behind makes catching up
much harder. Discussions are different: late posts and replies don't earn credit.

- **Weekly quizzes (10):** 15%
- **Weekly assignments (9; Week 9 is a built-in bye / catch-up week with lecture and quiz only):**
  35%
- **Weekly discussions (9, in Weeks 1–9):** 10%
- **Final project (4 equal milestones):** 40%

**Bye week and dropped grades:**

- **Class catch-up week (Week 9):** The third week from the end of the term has a lecture and quiz
  but no weekly assignment, so everyone has built-in time to catch up and deploy the first version
  of the Final Project (Milestone 3, due Friday, March 5).
- **Dropped grades:** I will drop your lowest quiz grade, your lowest weekly assignment grade, and
  your lowest discussion grade at the end of the term. You don't need to ask. Work you never turn in
  counts as a zero, and that zero can be the grade that gets dropped. All four Final Project
  milestones are required, and none are dropped.

### Weekly Discussions

Each week through Week 9, I'll start a new discussion in our class Teams channel. Your part is one
post and one reply, worth 5 points in all:

- **Post (3 points, due Friday):** Share one thing you learned that week that you found interesting
  or surprising. Include a few lines of code or a screenshot from your own work, and say what
  surprised you, what broke, or what you changed and why.
- **Reply (2 points, due Monday):** Comment on at least one classmate's post with a question, a
  suggestion, or a different approach.

You don't submit anything on Canvas. I read the discussion in Teams and enter your grade myself.

### Pull Request Comments

I review your work through comments on your pull request. Read every comment, fix what I ask you to
fix, and reply so I know you've seen it.

Sometimes I'll ask you to explain a choice you made in your code. Answer on the pull request, in
your own words and without AI help, by the following Friday. A few sentences is enough. This is a
normal part of the course, not an accusation. I'll enter your grade for that assignment once you've
answered. If you can't explain your code, I may ask to meet with you before I grade it.

### Help on Assignments

I encourage you to use an AI agent (such as GitHub Copilot, Claude, ChatGPT, or Gemini) to review
your code and pull requests before submitting—pointing out flaws without rewriting your work. Beyond
that, do not get assignment code from classmates or coding agents. Sharing a short snippet (about 10
lines at most) in a weekly discussion is fine. Reach out to me if you need help.

### Artificial Intelligence Policy

Students may not use GenAI tools in this course to produce course materials or assignments in whole
or in part. All work you submit for this course toward completion of course requirements must be
your own original work done specifically for this course and without substantive assistance from
others, including GenAI. Work you've completed for previous courses or are developing for other
courses this term also should not be submitted for this course.

There are two exceptions:

1. **AI code reviews.** As described under Help on Assignments, you may use any AI agent to review
   your code or pull requests before submitting. Use its feedback to improve your own work; do not
   have it write or rewrite your code for you. Here is a suggested review prompt:

   > "Perform an adversarial review of `<your-github-pr-link>`, pointing out my logical flaws,
   > semantic HTML/CSS and accessibility issues, and syntax problems, without providing full
   > rewrites of my work, in accordance with COCC academic honesty guidelines."

2. **Local IT troubleshooting.** You may use GenAI tools to solve IT problems on your own computer,
   such as trouble with Git, Node and npm, VS Code, or other setup issues.

You may not use GenAI to answer quiz questions, to build your assignments or final project, or to
write your discussion posts, your replies, or your answers to my pull request questions.

**Instructor use of AI.** In the interest of transparency: this course's materials, including this
syllabus, the course outline, reading summaries, lecture notes, assignments, quizzes, and code
examples, were built in partnership with generative AI coding agents (Google's Antigravity and
Anthropic's Claude Code). The agents produced first drafts, which I then reviewed and edited. I am
responsible for all of the content. My recorded lecture videos are entirely my own; I use the
lecture notes and code examples only as rough outlines. The reason for the different rules is that
the purpose of your assignments is for you to build skills by doing the work yourself. For details,
see
["How AI Was Used to Build This Course"](https://github.com/artzte/cocc-web-dev#how-ai-was-used-to-build-this-course)
in the course repository README.

Please see
[Student Rights and Responsibilities](https://www.cocc.edu/policies/general-procedures-manual/student/student-rights-and-responsibilities.aspx)
if you are unclear about COCC policies around academic honesty.

## Grading Scale

See the
[COCC Institutional Syllabus](https://www.cocc.edu/departments/elearning/canvas/institutional_syllabus.aspx).

## COCC Policies

See the
[COCC Institutional Syllabus](https://www.cocc.edu/departments/elearning/canvas/institutional_syllabus.aspx).
