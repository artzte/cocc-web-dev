## Week 1 Assignment 1b: Environment setup & semantic refactor

In this assignment, you will set up your tools, clone the course repository you created in
[Assignment 1a](week1-assignment-1a-create-repo.md), and refactor a visually styled "div soup"
business homepage—**Deschutes Trail Coffee**—into clean, valid semantic HTML5 while keeping its
original look.

Before editing anything, open the starting fixture in Chrome DevTools and look at the Accessibility
Tree. You will see that even though the page looks tidy, it has zero landmarks, zero headings, and
zero lists. Your job is to fix the underlying HTML structure so both sighted visitors and assistive
technologies get a well-structured page.

On Canvas, submit the URL of your Pull Request adding your completed `projects/week1` folder and the
address of your deployed `week1` page. Tag **artzte** as a reviewer on GitHub.

---

### Provided Fixtures

Copy the starting markup and styles from [`examples/week1/`](../../examples/week1/README.md), and
the tests from this page. You'll do this in step 4, before you start refactoring:

- [`examples/week1/div-soup.html`](../../examples/week1/div-soup.html) -> copy into
  `projects/week1/index.html`
- [`examples/week1/div-soup.css`](../../examples/week1/div-soup.css) -> copy into
  `projects/week1/src/styles/main.css`
- The test file printed under [Tests to Copy](#tests-to-copy) -> copy into
  `projects/week1/test/starter.test.js`

Browsers give tags like `<h1>`, `<p>`, `<ul>`, and `<address>` their own default styles, which is
why swapping one in for a `<div>` can change how a page looks. The starter kit's `reset.css` and the
first few rules in `div-soup.css` clear those defaults for you.

```html
<!-- Excerpt from examples/week1/div-soup.html — retrieve the full file linked above -->
<div class="top-bar">
  <div class="container top-bar-inner">
    <div class="brand">Deschutes Trail Coffee</div>
    <div class="top-links">
      <div class="link-item"><a href="#roasts">Roasts</a></div>
      ...
    </div>
  </div>
</div>
```

---

### Requirements

1. **Install Your Tools**:
   - Follow Steps 3–6 of [README Getting Started](../../README.md#getting-started), which cover each
     item below.
   - Install VS Code, Git, and Node.js (LTS). On Windows, follow the Windows part of Step 3,
     including the switch to Git Bash.
   - Clone your course repository and open it in VS Code.
   - Install the recommended Prettier extension.
   - Try the starter kit.
2. **Scaffold Your Portfolio Page**:
   - Create your `week1` branch first, as shown in [Workflow & Submission](#workflow--submission).
   - From the repository root, run `npm run weekly:create portfolio`. You only do this once.
   - Replace "Your Name" in `projects/portfolio/index.html` with your own name.
   - Run `npm install` and `npm run check` inside `projects/portfolio`.
   - This page will be the home page of your own course website. Once I've set up your hosting,
     you'll find its web address in the **Summary** tab of the GitHub Actions run that publishes it.
     [Workflow & Submission](#workflow--submission) explains where to look.
3. **Scaffold Your Week 1 Project**:
   - Back in the repository root, run `npm run weekly:create week1`.
   - Run `npm install` inside `projects/week1`.
4. **Copy the Provided Files**:
   - Replace the contents of `projects/week1/index.html` with the contents of
     [`div-soup.html`](../../examples/week1/div-soup.html).
   - Replace the contents of `projects/week1/src/styles/main.css` with the contents of
     [`div-soup.css`](../../examples/week1/div-soup.css).
   - Replace the contents of `projects/week1/test/starter.test.js` with the
     [tests below](#tests-to-copy). You don't need to edit them. They will all fail until you
     refactor the page.
5. **Page-Level Landmarks**:
   - Put `<header>`, `<main>`, and `<footer>` directly inside `<body>`, not inside another element.
     They replace the three outermost `<div>`s: `.top-bar`, `.page-body`, and `.bottom-bar`.
   - Replace the top bar with a `<header>` containing a `<nav aria-label="Primary">` (or similarly
     clear label).
   - Replace the page body with a single `<main>` element.
   - Replace the hours/location sidebar with an `<aside>`.
   - Replace the bottom bar with a `<footer>` containing a labeled `<nav aria-label="Footer">` (or
     equivalent label distinguishing it from the primary nav).
6. **Sections, Articles, and Headings**:
   - Use exactly one `<h1>` for the hero title ("Small-Batch Coffee Roasted in Central Oregon").
   - Replace the major content blocks (Seasonal Roasts, How We Roast, Upcoming Cafe Events) with
     `<section>` elements and `<h2>` headings.
   - Turn each roast card (`.card`) and each event (`.event-item`) into an `<article>`. Inside each
     one, turn its title (`.card-heading` or `.event-title`) into an `<h3>`.
   - Replace "Sourcing Standards" and "Weekly Hours" with `<h3>` headings (and "Cafe Hours &
     Location" with an `<h2>`), keeping heading levels strictly sequential with no skipped levels.
7. **Lists, Dates, and Contact Semantics**:
   - Convert both navigation link groups and the weekly hours rows into `<ul>` / `<li>` lists (a
     `<dl>` is also acceptable for the weekly hours, but it needs a little extra CSS to keep each
     day and its hours on one line).
   - Wrap the event dates in `<time datetime="...">` elements. The visible text stays as it is, but
     the `datetime` value needs a format that browsers can read:
     - Date only: year-month-day, with two digits for the month and day, as in
       `datetime="2027-01-17"`.
     - Date and time: add a `T` and the time on a 24-hour clock, with two digits for the hour, as in
       `datetime="2027-01-17T09:00"`. Either form is fine for this assignment.
     - For more examples, see
       [MDN: The `<time>` Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/time).
   - Wrap the cafe street address, phone, and email in an `<address>` element, with `tel:` and
     `mailto:` links for the phone and email. My preferred format for the phone link is
     `<a href="tel:+15415550148">(541) 555-0148</a>` (`tel:+1-541-555-0148` is fine too).
   - In the Seasonal Roasts section, change the text inside each roast card (`.card-meta`,
     `.card-body`, and `.card-price`) from `<div>` to `<p>`. Other `<div>`s on the page hold
     paragraphs too, such as the hero text, the story, and the event descriptions. Converting those
     is optional.
8. **Visual Parity & Clean Checks**:
   - Keep the page's original look. At desktop and phone widths, the layout, colors, text sizes, and
     spacing should match the starting page. Differences of a few pixels are fine, and so is the
     link styling on your new phone and email links.
   - If you remove or rename a class, update its selectors in `src/styles/main.css` to match.
   - Optional: to check your work,
     [compare screenshots](../../README.md#compare-screenshots-optional) from before and after. Take
     the "before" ones before you start editing.
   - `npm run check` passes cleanly (`html-validate`, `stylelint`, `prettier --check`, Vitest, and
     `vite build`).
   - Passing the tests is the minimum, not the grade. They read your HTML, but they can't judge
     whether you picked the right element for each piece of content or whether the page still
     matches its original look.

---

### Tests to Copy

Replace everything in `projects/week1/test/starter.test.js` with this:

```javascript
import { describe, it, expect, beforeEach } from 'vitest'
import indexHtml from '../index.html?raw'

describe('Week 1 semantic refactor', () => {
  beforeEach(() => {
    document.documentElement.innerHTML = indexHtml
  })

  it('uses core page landmarks', () => {
    for (const tag of ['header', 'main', 'footer']) {
      expect(
        document.querySelectorAll(`body > ${tag}`).length,
        `one <${tag}> directly inside <body>, not inside another element`,
      ).toBe(1)
    }
    expect(document.querySelectorAll('main').length, 'only one <main> on the page').toBe(1)
    expect(document.querySelector('aside'), 'page has an <aside>').not.toBeNull()
  })

  it('labels multiple nav landmarks', () => {
    const navs = [...document.querySelectorAll('nav')]
    expect(navs.length, 'page has primary and footer <nav> landmarks').toBeGreaterThanOrEqual(2)
    for (const nav of navs) {
      expect(
        nav.hasAttribute('aria-label') || nav.hasAttribute('aria-labelledby'),
        'each <nav> has an accessible label',
      ).toBe(true)
    }
  })

  it('has one h1 and sequential headings without skipping levels', () => {
    expect(document.querySelectorAll('h1').length, 'exactly one <h1>').toBe(1)
    expect(
      document.querySelectorAll('h2').length,
      'section and aside <h2>s',
    ).toBeGreaterThanOrEqual(4)
    expect(
      document.querySelectorAll('h3').length,
      'card, event, and sub-section <h3>s',
    ).toBeGreaterThanOrEqual(7)
    const levels = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].map((h) =>
      Number(h.tagName[1]),
    )
    for (let i = 1; i < levels.length; i++) {
      expect(
        levels[i] - levels[i - 1],
        `<h${levels[i - 1]}> then <h${levels[i]}> skips a level`,
      ).toBeLessThanOrEqual(1)
    }
  })

  it('uses paragraphs in the roast cards', () => {
    const roasts = [...document.querySelectorAll('#roasts article')]
    expect(roasts.length, '3 roast <article>s inside id="roasts"').toBeGreaterThanOrEqual(3)
    for (const roast of roasts) {
      expect(
        roast.querySelectorAll('p').length,
        'each roast card has a <p> for its roast type, description, and price',
      ).toBeGreaterThanOrEqual(3)
    }
  })

  it('uses articles, lists, time, and address elements', () => {
    expect(
      document.querySelectorAll('article').length,
      '3 roasts + 2 events',
    ).toBeGreaterThanOrEqual(5)
    expect(
      document.querySelectorAll('nav ul li a').length,
      'nav links live in lists',
    ).toBeGreaterThanOrEqual(8)
    expect(
      document.querySelectorAll('time[datetime]').length,
      'event dates use <time datetime>',
    ).toBeGreaterThanOrEqual(2)
    expect(document.querySelector('address'), 'contact info uses <address>').not.toBeNull()
  })
})
```

---

### Workflow & Submission

Run these commands from your repository root in VS Code's integrated terminal:

```bash
# 1. Switch to main and pull latest changes
git checkout main
git pull

# 2. Create your week1 branch
git checkout -b week1

# 3. Scaffold your plain starter portfolio (one-time)
npm run weekly:create portfolio

# 4. Personalize projects/portfolio/index.html with your name, then verify it builds
cd projects/portfolio
npm install
npm run check
cd ../..

# 5. Scaffold projects/week1 and install its dependencies
npm run weekly:create week1
cd projects/week1
npm install

# 6. Copy the three provided files before you start refactoring:
#    examples/week1/div-soup.html -> projects/week1/index.html
#    examples/week1/div-soup.css -> projects/week1/src/styles/main.css
#    the tests above -> projects/week1/test/starter.test.js
#    Then start Vite
npm run dev

# 7. In a second terminal tab inside projects/week1, run live tests while you edit
#    (if you want to compare screenshots, take the "before" ones first)
npm run test:watch

# 8. Format, lint, test, and verify the production build before committing
npm run format
npm run check

# 9. Stage, commit, and push your branch
git add .
git commit -m "feat(week1): add starter portfolio and semantic HTML5 refactor"
git push -u origin week1
```

Open a Pull Request on GitHub targeting `main`, optionally run an adversarial AI code review on your
PR first (see the suggested prompt in the
[syllabus](../syllabus/syllabus.md#artificial-intelligence-policy)), tag **artzte** as reviewer, and
submit the PR URL on Canvas.

Submit the address of your deployed `week1` page too. Every push builds and deploys your work; when
the run finishes, open it under **Actions** and copy the address from its **Summary** tab. The
address has a private code in it, so please don't share it with classmates or link to it from your
portfolio page.

You can start before I've added your deployment credentials. If you push before they're in place,
your checks still run but nothing is published. Once I've set them up, go to **Actions -> Deploy
Student Projects -> Run workflow** in your repository on GitHub. If your PR isn't merged yet, choose
your `week1` branch under **Use workflow from**; the default, `main`, doesn't have your project
until the merge. Add the address to your Canvas submission once that run finishes.

**Deadline:** Friday, January 8, 2027 at 11:59 PM.
