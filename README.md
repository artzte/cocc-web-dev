# CIS 295 — Web Development II

Course materials for CIS 295 at Central Oregon Community College (Winter 2027). See the
[COCC catalog page](https://catalog.cocc.edu/course-outlines/cis-295/) for the official course
description and the [course outline](course-outline.md) for the week-by-week plan.

## Credits and Acknowledgments

This course uses Google's free [web.dev Learn](https://web.dev/learn) series (_Learn HTML_, _Learn
CSS_, _Learn Responsive Design_, _Learn Accessibility_, _Learn Forms_, and _Learn Performance_) as
its primary reading backbone, supplemented by [MDN Web Docs](https://developer.mozilla.org/), the
[Tailwind CSS Documentation](https://tailwindcss.com/docs), the
[Google Search Central SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide),
the [PostCSS site](https://postcss.org/), and the [Nielsen Norman Group](https://www.nngroup.com/).

This repository does not reproduce those readings. The outlines, lecture notes, exercises, and
examples here were built for this course in partnership with AI coding agents (see
[How AI Was Used to Build This Course](#how-ai-was-used-to-build-this-course)) and point students to
the relevant online readings.

### Additional Readings

Most assigned readings are web.dev modules, listed by week in the
[course outline](course-outline.md). These are the readings from other sources, plus one web.dev
page used outside its usual topic:

- [MDN: `@layer`](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer) (Week 2)
- [Tailwind CSS Documentation: Compatibility](https://tailwindcss.com/docs/compatibility) (Week 2)
- [PostCSS: Official Site](https://postcss.org/) (Week 2)
- [MDN Glossary: CSS Preprocessor](https://developer.mozilla.org/en-US/docs/Glossary/CSS_preprocessor)
  (Week 2)
- [Nielsen Norman Group: Usability 101: Introduction to Usability](https://www.nngroup.com/articles/usability-101-introduction-to-usability/)
  (Week 4)
- [web.dev Learn Forms: How to Test Forms for Usability](https://web.dev/learn/forms/usability-testing)
  (Week 4; part of the web.dev series, and used for any page, not just forms)
- [MDN: What is a URL?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL)
  (Week 5)
- [MDN: History API](https://developer.mozilla.org/en-US/docs/Web/API/History_API) (Week 5)
- [Tailwind CSS Documentation: Styling with Utility Classes](https://tailwindcss.com/docs/styling-with-utility-classes)
  (Week 7)
- [Tailwind CSS Documentation: Responsive Design](https://tailwindcss.com/docs/responsive-design)
  (Week 7)
- [Tailwind CSS Documentation: Theme Variables](https://tailwindcss.com/docs/theme) (Week 7)
- [MDN: Using Custom Elements](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements)
  (Week 7)
- [Google Search Central: SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
  (Week 8)
- [MDN: Publishing Your Website](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Publishing_your_website)
  (Week 9)

The lectures and assignments also link extensively to [MDN Web Docs](https://developer.mozilla.org/)
reference pages on individual HTML elements, CSS features, and related topics. Those aren't listed
here.

## How AI Was Used to Build This Course

I want to be upfront about this, because I'm asking you not to use generative AI for your
coursework.

**What was built with AI.** Everything in this repository was built in partnership with generative
AI coding agents, specifically Google's Antigravity and Anthropic's Claude Code. That includes the
course outline, syllabus, reading summaries, lecture notes, assignments, quizzes, starter kit, and
supporting scripts. In each case, the AI agents produced the first version, and I then reviewed and
edited it.

**What was not built with AI.** My recorded lecture videos are entirely my own. I use the lecture
notes and code examples as rough outlines, but what I say and demonstrate in the videos is mine.

For how I directed and reviewed that work, and why the rules are different for you, see
[Course Authoring Details](course-authoring-details.md).

## Student Use of Generative AI

**Allowed:**

- **IT problems on your own computer.** You may use generative AI to solve trouble with Git, Node
  and npm, VS Code, and other setup and environment issues. Getting your tools working isn't what
  this course is assessing, so don't stay stuck on it.
- **AI code and pull request reviews.** You are permitted—and encouraged—to use any AI agent (such
  as GitHub Copilot, Claude, ChatGPT, or Gemini) to review your code or pull requests before
  submitting. Use its feedback to improve your own code; don't have it write or rewrite the code for
  you. Here is a suggested prompt:

  > "Perform an adversarial review of `<your-github-pr-link>`, pointing out my logical flaws,
  > semantic HTML/CSS and accessibility issues, and syntax problems, without providing full rewrites
  > of my work, in accordance with COCC academic honesty guidelines."

**Not allowed:** You may not use generative AI to answer quiz questions, to build your assignments
or final project, or to write your discussion posts, replies, or answers to my pull request
questions, in whole or in part. The work you submit must be your own.

Submitting AI-generated work as your own is a violation of academic honesty under COCC's
[Student Rights and Responsibilities](https://www.cocc.edu/policies/general-procedures-manual/student/student-rights-and-responsibilities.aspx).
If you're not sure whether a particular use is allowed, ask me first. If you're stuck on an
assignment, reach out to me for help rather than turning to AI.

---

# Getting Started

You do **not** need prior Git, command-line, or JavaScript experience for this class. Follow the
steps below in Week 1 to get your environment running. You may be a confident Git, command-line, and
JS user already; if so you can just follow the steps listed immediately below. Most folks will want
to skip to the next section,
[Tools You'll Need](https://github.com/artzte/cocc-web-dev#tools-youll-need), and go through the
setup steps.

> [!TIP]
>
> **Already comfortable with Git, SSH, and Node?** Here's the short version of the setup below:
>
> - **GitHub Education:** Add your COCC email to your GitHub account and apply for GitHub Education
>   benefits early (unlocks free Copilot PR reviews and Codespaces).
> - **Private repo from template:** Create a **private** repo named `lastname-cocc-web-dev` from the
>   `artzte/cocc-web-dev` template, add `artzte` as a collaborator, and submit the repository link
>   on Canvas by Wednesday of Week 1.
> - **Clone & identity:** Clone however you prefer (SSH or HTTPS) and set your Git author email to
>   your COCC address (globally or just for this repo).
> - **Toolchain & AI guardrails:** Have Node.js LTS, Chrome, and one other browser installed. In VS
>   Code, open the repository root, trust the workspace on open so `.vscode/settings.json` disables
>   Copilot/inline AI and configures Prettier on save, and install the recommended Prettier
>   extension (`esbenp.prettier-vscode`). In any other editor, disable AI completions and agents for
>   coursework and configure it to format with `.prettierrc`.
> - **Smoke-test the starter kit:** Install dependencies inside `starter` and verify the dev server,
>   watch-mode tests, and full check script all run cleanly.
> - **Track course updates:** Add the course template repo as a second remote (keeping `origin` as
>   your default checkout remote) so you can pull future weekly materials without touching
>   `projects/`.
> - **Weekly workflow:** Branch from an up-to-date `main`, scaffold each assignment using the repo's
>   project generator (rather than copying `starter` manually), pass the format/lint/test/build
>   checks, push, open a PR targeting `main` with `artzte` as reviewer, and submit the PR URL on
>   Canvas.

## Tools You'll Need

- [GitHub account](https://github.com/signup) (using your COCC email) +
  [GitHub Education benefits](https://github.com/settings/education/benefits)
- [Visual Studio Code](https://code.visualstudio.com/) _(plus the Prettier extension, installed in
  [Step 5](#step-5-install-the-prettier-extension))_
- [Git](https://git-scm.com/downloads) _(used from the command line in VS Code's integrated
  terminal; please don't use a separate Git app)_
- [Node.js (LTS)](https://nodejs.org/en) _([Step 3](#step-3-install-git-and-nodejs) has the quickest
  way to install Git and Node.js on Windows)_
- Recent versions of **Chrome** (for DevTools and Lighthouse) plus at least one other browser
  (**Firefox** or **Safari**) for cross-browser checks

## Step 1: Create a GitHub Account and Claim Education Benefits

Do this early in Week 1—GitHub Education approval can take a day or two.

1. Sign up at [github.com/signup](https://github.com/signup) (or add your COCC email to an existing
   account under [GitHub Emails](https://github.com/settings/emails)).
2. Apply for [GitHub Education](https://github.com/settings/education/benefits) using your COCC
   email. This unlocks free GitHub Copilot PR reviews and GitHub Codespaces.

## Step 2: Create Your Personal Course Repository

You will create your own private copy of this template repository and submit all work via Pull
Requests.

1. While signed in to GitHub, visit the [course repository](https://github.com/artzte/cocc-web-dev).
2. Click the green **Use this template** button and choose **Create a new repository**.
3. Name your repository with your last name, e.g. `lastname-cocc-web-dev`.
4. Choose **Private** visibility, then click **Create repository**.
5. Open **Settings -> Collaborators** in your new repository and add me (`artzte`) as a
   collaborator.
6. Submit the link to your repository on Canvas. This is
   [Assignment 1a](modules/week1/week1-assignment-1a-create-repo.md), due Wednesday of Week 1.

## Step 3: Install Git and Node.js

Install [Visual Studio Code](https://code.visualstudio.com/) first and open it. If you see a **"Sign
in to use GitHub Copilot"** popup or banner, close or ignore it. You don't need Copilot in your
editor for this class. _(If you already use Copilot for other projects, you don't need to sign out:
this repository's [`.vscode/settings.json`](.vscode/settings.json) turns off Copilot Chat and inline
AI suggestions while you're working in your course folder.)_

### Windows

1. In VS Code, open a terminal (**Terminal -> New Terminal**) and install Git. Answer `Y` if you're
   asked to accept any terms, and choose **Yes** when Windows asks for permission to install.

   ```powershell
   winget install --id Git.Git -e --source winget
   ```

   When that finishes, install Node.js:

   ```powershell
   winget install --id OpenJS.NodeJS.LTS -e --source winget
   ```

   If Windows doesn't recognize `winget`, use the regular installers for
   [Git](https://git-scm.com/downloads) and [Node.js (LTS)](https://nodejs.org/en), accept their
   default options, and then continue with step 2. If you're asked for an administrator password you
   don't have, as on a borrowed or shared computer, contact me.

2. After both finish, close every terminal with its trash-can icon, then close VS Code with **File
   -> Exit**. Programs that were already open can't find the new tools until they restart.
3. Reopen VS Code and make Git Bash your default terminal: press **Ctrl+Shift+P**, run **Terminal:
   Select Default Profile**, and choose **Git Bash**. The commands in this course are written for
   Bash, and PowerShell's default security settings can block `npm`.
4. Open a new terminal (**Terminal -> New Terminal**). Its label should say **bash**. If an old
   **powershell** terminal is still open, close it with its trash-can icon.

### macOS

In VS Code's terminal, run `xcode-select --install` and follow the prompts to install Git. If it
says the tools are already installed, you have Git. Then install
[Node.js (LTS)](https://nodejs.org/en), and quit and reopen VS Code.

### Linux

Install Git with your package manager and [Node.js (LTS)](https://nodejs.org/en), then quit and
reopen VS Code.

### Check Your Installation

In a new VS Code terminal, each of these should print a version number:

```bash
git --version
node --version
npm --version
```

Node.js needs to be v20.11 or higher. If yours is older, install the current LTS version. On
Windows, two problems are common:

- **"Running scripts is disabled on this system"** means you're still in PowerShell. Repeat steps 3
  and 4 above.
- **"Command not found"** means VS Code didn't fully restart. Use **File -> Exit** and reopen it, or
  restart your computer.

## Step 4: Clone Your Repository

Use **VS Code's integrated terminal** (**Terminal -> New Terminal**) rather than a separate terminal
app so HTTPS sign-in opens cleanly in your browser without SSH keys or personal access tokens:

```bash
# Configure your name and COCC email for Git commits (one-time setup)
git config --global user.name "Your Name"
git config --global user.email "your-cocc-email@cocc.edu"

# Let a plain "git push" work the first time you push a new branch (one-time setup)
git config --global push.autoSetupRemote true

# Make a course folder in your home folder and move into it
mkdir -p ~/cis295
cd ~/cis295

# Clone your repository: copy its HTTPS address from the green Code button on GitHub
git clone https://github.com/<your-gh-handle>/lastname-cocc-web-dev.git
```

Keep the folder out of OneDrive, which often includes Desktop and Documents on Windows. Syncing can
interfere with `npm install`.

The first time you clone, Git asks you to sign in to GitHub. On Windows, choose **Sign in with your
browser**. If the terminal seems stuck, look for the sign-in window behind VS Code or in the
taskbar.

Then open the cloned folder in Visual Studio Code (**File -> Open Folder...**; look for `cis295` in
your home folder) and click **Yes, I trust the authors** when VS Code asks whether you trust the
folder so the workspace settings take effect. Open the repository root (`lastname-cocc-web-dev`),
not `starter/` on its own, so VS Code loads [`.vscode/settings.json`](.vscode/settings.json).

## Step 5: Install the Prettier Extension

This repository formats HTML, CSS, JavaScript, and Markdown with [Prettier](https://prettier.io/)
using the rules in [`.prettierrc`](.prettierrc) (including Unix `LF` line endings). Without the
Prettier extension installed, VS Code won't use the class formatting rules—and its built-in HTML
formatter can rewrite files in ways that conflict with `npm run check`.

1. When you open the repository folder in VS Code, click **Install** on the bottom-right prompt to
   install the recommended **Prettier - Code formatter** extension (listed in
   [`.vscode/extensions.json`](.vscode/extensions.json)).
2. If you don't see the prompt (or already dismissed it), open the Extensions panel
   (**Ctrl+Shift+X** on Windows/Linux, **Cmd+Shift+X** on macOS), search for **Prettier - Code
   formatter** (`esbenp.prettier-vscode`), and click **Install**. You can also install it from VS
   Code's terminal:

   ```bash
   code --install-extension esbenp.prettier-vscode
   ```

   On macOS, set up the `code` command first: press **Cmd+Shift+P**, type `shell command`, and
   choose the option to install `code` in PATH.

3. Open any file in the repo (such as `starter/index.html`) and check the bottom-right status bar in
   VS Code: you should see **Prettier** and **LF**. From now on, saving a file formats it with the
   class settings automatically.

## Step 6: Run the Starter Kit

From VS Code's terminal inside your cloned repository:

```bash
cd starter
npm install
npm run dev
```

Open the local URL that Vite prints in Chrome (`http://localhost:5173`). In a second terminal tab,
start live test feedback so tests re-run automatically whenever you save a file:

```bash
cd starter
npm run test:watch
```

To verify linting, formatting, tests, and the production build in one pass:

```bash
npm run check
```

## Weekly Workflow

Run these commands from your repository root in VS Code's integrated terminal for each weekly
assignment (replace `week1` with the current week):

```bash
# 1. Switch to main and pull latest changes (including any merged PRs from prior weeks)
git checkout main
git pull

# 2. Create a new branch for this week's assignment
git checkout -b week1

# 3. Scaffold projects/week1 from the starter kit (preferred; scripts/mpf.sh week1 also works in Bash)
npm run weekly:create week1

# 4. Install dependencies and start the local dev server while you work
cd projects/week1
npm install
npm run dev

# 5. In a second terminal tab inside projects/week1, run tests in watch mode for live feedback
npm run test:watch

# 6. Format, lint, test, and verify the production build before committing
npm run format
npm run check

# 7. Stage, commit, and push your branch to GitHub
git add .
git commit -m "feat: complete week1 assignment"
git push -u origin week1
```

Always use `npm run weekly:create <week>` (not manual folder copies) to scaffold each project
folder.

Once pushed, open a Pull Request on GitHub targeting `main`, optionally run an adversarial AI code
review on your PR first, tag **`artzte`** as reviewer, and submit the PR URL on Canvas. Your
projects deploy to a live CloudFront URL only after I've added AWS credentials to your repository,
which I do once you've submitted your repository link. Until then, the checks still run but nothing
is published. Once your project deploys, copy its address from the workflow run's **Summary** tab
and submit it along with your PR URL. Weekly addresses are private, so please don't share them with
classmates. For details, see [Student Project Hosting and Deployment](infra/README.md).

## Compare Screenshots (Optional)

When a change shouldn't alter how a page looks, you can check that by comparing screenshots from
before and after. This is most useful in Week 1, but it works for any project.

**One-time setup.** Download the browser that takes the screenshots. If `npx` asks to install a
package here or in the steps below, answer `y`.

```bash
npx playwright install chromium
```

If a later `screenshot` command says the browser is missing, run that install command again. On
Linux, if the browser won't start, run `npx playwright install-deps chromium`.

**Before you edit**, start `npm run dev`. In a second terminal tab, inside the same project folder,
take one screenshot at desktop width and one at mobile width. If Vite printed an address other than
`http://localhost:5173`, use that one instead.

```bash
npx playwright screenshot --full-page --viewport-size="1280,800" http://localhost:5173 before.png
npx playwright screenshot --full-page --viewport-size="375,800" http://localhost:5173 before-mobile.png
```

**After you edit**, take new screenshots and compare each pair:

```bash
npx playwright screenshot --full-page --viewport-size="1280,800" http://localhost:5173 after.png
npx pixelmatch before.png after.png diff.png 0.1

npx playwright screenshot --full-page --viewport-size="375,800" http://localhost:5173 after-mobile.png
npx pixelmatch before-mobile.png after-mobile.png diff-mobile.png 0.1
```

`pixelmatch` prints how many pixels are different and marks them in red in the `diff` image. Zero
means the two screenshots match. If you changed something on purpose, the count won't be zero, and
your terminal may mark the command as failed. That's expected: open the `diff` image and check that
only the things you meant to change are red.

If it says **"Image dimensions do not match"**, it can't compare them, because your page got taller
or shorter. Usually some spacing changed, or a CSS selector no longer matches your HTML. Open the
two screenshots side by side, start at the top, and find the first spot that moved. Fix that, take
the "after" screenshot again, and compare again.

Git ignores these screenshots, so they won't end up in your pull request.

## Receiving Course Updates

I will periodically add new weekly materials and examples to the course template repository. Run
these commands in VS Code's integrated terminal to pull them into your repository:

```bash
# One-time setup: add the course template as a remote
git remote add template https://github.com/artzte/cocc-web-dev.git
git config checkout.defaultRemote origin
```

Whenever new course updates are posted:

```bash
# 1. Switch to main and make sure your working tree is clean
git checkout main
git pull

# 2. Fetch the latest changes from the course template repo
git fetch template

# 3. Overwrite template files from the repo root (leaves your projects/ folder intact)
git checkout template/main -- .

# 4. Commit the template updates as a single commit
git commit -m "chore: pull updates from course template"
```
