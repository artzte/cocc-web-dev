# Student Project Hosting and Deployment

Every project you build under `projects/<project>/` (such as `projects/week1`, `projects/portfolio`,
and `projects/final`) can be deployed automatically to our shared AWS hosting environment. Once
deployed, each project runs at:

```text
https://d1f9yt0ja8k4zu.cloudfront.net/<your-slug>/<address>/
```

For example, if your repository is `jdoe-cocc-web-dev`, your sites are served at:

- `https://d1f9yt0ja8k4zu.cloudfront.net/jdoe` _(redirects automatically to `/jdoe/portfolio/`)_
- `https://d1f9yt0ja8k4zu.cloudfront.net/jdoe/portfolio/` _(starts as a plain HTML page, styled into
  your full Developer Portfolio in Week 10)_
- `https://d1f9yt0ja8k4zu.cloudfront.net/jdoe/final/`
- `https://d1f9yt0ja8k4zu.cloudfront.net/jdoe/week1-1a2b3c4d/` _(each week has its own private
  code)_

Visiting a project link that hasn't been deployed yet (such as `/jdoe/final/` early in the term)
shows a friendly **"Not found — coming soon"** `404` page.

## Private Addresses for Weekly Projects

The class homepage links to every student's portfolio, and nothing else. Your weekly projects each
get a short code in their address so your classmates can't find your work by guessing the link:

- The code is different for each project and stays the same every time you deploy.
- To find an address, open the workflow run's **Summary** tab (see
  [Triggering a Deployment](#triggering-a-deployment)). Submit it on Canvas along with your PR link.
- Please don't share weekly addresses with classmates, or link to them from your portfolio before
  Assignment 9 in Week 10.
- This isn't a password. Anyone who has the link can open the page.

## Architecture and Build Workflow

```mermaid
flowchart LR
    subgraph GitHub ["Your GitHub Repo"]
        Push["Push to projects/**\n(or click 'Run workflow')"]
        Checks["GitHub Action\n1. npm ci\n2. npm run lint\n3. npm run format:check\n4. npm test\n5. vite build --base=/<slug>/<address>/"]
        Push --> Checks
    end

    subgraph AWS ["Course AWS Account (artzt-cocc)"]
        S3["S3 Bucket\ns3://cocc-cis295-projects-.../<slug>/<address>/\n• index.html, about.html, ...\n• assets/*"]
        CF["CloudFront CDN\n+ Viewer-Request Router\n(/<slug> -> /<slug>/portfolio/,\n403/404 -> /404.html)"]
        Checks -->|"aws s3 sync\n(scoped student token)"| S3
        CF -->|"Origin Access Control"| S3
    end

    Browser["Browser\nhttps://d1f9yt0ja8k4zu.cloudfront.net/<slug> or /<slug>/<address>/"] --> CF
```

## Running Build Checks Locally Before Pushing

Every project scaffolded with `npm run weekly:create <name>` includes an `npm run check` script that
runs the exact same verification steps as the GitHub Action without modifying any files:

```bash
cd projects/final
npm run check
```

Under the hood, `npm run check` runs four steps in order:

1. `npm run lint` — validates your HTML (`html-validate`) and CSS (`stylelint`)
2. `npm run format:check` — verifies formatting with Prettier (run `npm run format` to fix)
3. `npm test` — runs your Vitest suite once (use `npm run test:watch` while coding)
4. `npm run build` — runs `vite build` across all root `.html` files

## Triggering a Deployment

Once I add your scoped deployment settings (the `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, and
`LINK_KEY` secrets and the `STUDENT_SLUG` variable) to your private GitHub repository, your projects
deploy in two ways:

- **Automatically on push:** Any push that changes files inside `projects/<name>/` checks, builds,
  and deploys only the modified project folder(s).
- **Manually from GitHub:** Open your repo on GitHub, go to **Actions -> Deploy Student Projects ->
  Run workflow**, choose your branch under **Use workflow from** if your work isn't merged to `main`
  yet, optionally enter a specific project folder (like `final` or `portfolio`), and click **Run
  workflow**.

Open the completed workflow run's **Summary** tab to copy your live CloudFront URL.

## Multi-Page Sites and Relative Links

Because your site lives under `/<your-slug>/<address>/` rather than at the root of the domain:

- Always link between pages using relative paths (`./about.html`, `./contact.html`) rather than
  root-absolute paths (`/about.html`).
- Link from your Developer Portfolio (`/<your-slug>/portfolio/`) to your Final Project with a
  sibling relative path (`../final/`). For the weekly projects you feature in Week 10, copy the full
  address, code included, from the deploy summary (`../week3-1a2b3c4d/`). Because your portfolio
  lives in its own `projects/portfolio/` folder, you can freely add subfolders, stylesheets, and
  extra pages inside it without ever conflicting with `week1`–`week8` or `final`.
- The CloudFront viewer-request router
  ([`infra/lib/student-hosting-stack.ts`](lib/student-hosting-stack.ts)) redirects `/<your-slug>` to
  `/<your-slug>/portfolio/`, redirects extensionless project directories (like `/jdoe/final`) to
  `/jdoe/final/`, serves `index.html`, and returns `/404.html` ("Not found — coming soon") for
  projects that haven't been deployed yet.

## Exploring the Infrastructure Code

Everything that powers course hosting lives right here in the repository:

- [`.github/workflows/deploy-projects.yml`](../.github/workflows/deploy-projects.yml) — the GitHub
  Action that installs dependencies, runs `lint`, `format:check`, `test`, builds with Vite, and
  syncs each project's `dist/` folder to S3.
- [`infra/lib/student-hosting-stack.ts`](lib/student-hosting-stack.ts) — the AWS CDK stack defining
  the private S3 bucket, CloudFront CDN distribution, `X-Robots-Tag: noindex, nofollow` response
  headers policy, and directory router function.
- [`infra/scripts/issue-student-token.sh`](scripts/issue-student-token.sh) — provisions each
  student's scoped IAM user (`cocc-cis295-student-<slug>`) restricted strictly to
  `s3://.../<slug>/*`.
- [`infra/site/index.html`](site/index.html) and
  [`infra/scripts/deploy-root-index.sh`](scripts/deploy-root-index.sh) — template and script for the
  class homepage listing every student's portfolio.
- [`infra/OPERATIONS.md`](OPERATIONS.md) — instructor operations runbook.

None of the course sites are indexed by search engines: CloudFront attaches an
`X-Robots-Tag: noindex, nofollow` header to every response.
