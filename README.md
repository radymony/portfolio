# Rady Mony’s portfolio

A single-page Next.js, TypeScript, and Tailwind CSS portfolio for web and mobile development internship opportunities.

## Run in VS Code

Open this folder in VS Code. Using Node.js 22 or newer, run these commands in the integrated terminal.

```sh
npm ci
npm run dev
```

Open the local URL printed in the terminal, usually [localhost:3000](http://localhost:3000/). The previous local address at `/portfolio/` also redirects there. If Next.js reports that a dev server is already running for this folder, open the existing server’s URL.

Run `npm run build` to type-check the project and generate the production site in `out/`. The production URL prefix defaults to `/portfolio` for GitHub Pages. Set `NEXT_PUBLIC_BASE_PATH=` before building to serve the export from the domain root.

## Update the content

Edit [src/data.ts](src/data.ts) to update the introduction, education, work history, skills, project details, and contact links. Add verified contributions, results, technologies, implementation status, and API integration notes as they become available. Empty optional fields stay hidden.

- Put screenshots or UI mockups in `public/projects/`. Add each image to the project's `screenshots` list, for example `{ file: '/projects/uems.webp', alt: 'Campus event list grouped by date' }`. The first available image becomes the cover. Additional images appear under Project details. A schematic cover appears when there is no image.
- Add complete HTTPS URLs for repository, demo, GitHub, Telegram, and LinkedIn links. Enter a plain email address in `profile.contact.email` and a phone number in `profile.contact.phone`.
- Place Rady’s CV in `public/` and set `profile.cvFile` to its path, for example `/rady-mony-cv.pdf`. The hero displays Contact Me until the configured file exists.
- Place Rady’s profile portrait in `public/` (currently `/DSC_0197.jpg`) and set `profile.photo` in `src/data.ts`. A custom lotus-monogram profile emblem appears when no portrait image is present.
- Rebuild after changing content or files.

## Hero image

The Hero visual uses [the technology illustration](public/tech-hero.jpg) paired with Rady’s profile card.

## Deploy to GitHub Pages

The expected production address is [radymony.github.io/portfolio](https://radymony.github.io/portfolio/).

1. In the repository, open **Settings → Pages → Build and deployment** and select **GitHub Actions** as the source.
2. Commit the application, its public assets, the npm lockfile, the export checker, and `.github/workflows/deploy.yml` to `main`. GitHub discovers workflows in the hidden `.github/workflows/` directory.
3. Open **Actions → Portfolio Pages**. After **Validate and build** and **Deploy to GitHub Pages** succeed, open the deployment URL in the `github-pages` environment.

Pushes to `main` publish automatically. Pull requests targeting `main` build and validate with read-only repository access. To redeploy manually, open **Actions → Portfolio Pages → Run workflow** and select `main`. Other manual branches only run validation. The deploy job uses GitHub’s built-in token with Pages and OIDC permissions. No personal access token is required. [GitHub Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

CI uses Node.js 24, caches npm downloads, runs `npm ci`, runs any configured lint, typecheck, and test scripts, then runs `npm run build`. The Next.js build performs TypeScript checks. A Python standard-library check validates the exported HTML, local asset paths, CSS URLs, and section links before the artifact can be published.

Project repositories build with a base path of `/<repository>`. A repository named `<owner>.github.io` builds at the domain root. The workflow passes this path into the existing Next.js configuration at build time. The published artifact contains the contents of `out/`, including the generated `404.html`. The portfolio uses fragment navigation, so refreshing a section loads the same static page. The contact form opens an email draft in the visitor’s mail app.

### Verify locally

Run the following from the project root with Node.js 24, npm, and Python 3. To check a user-site build, set `NEXT_PUBLIC_BASE_PATH=''` for both the build and the checker.

```sh
npm ci
NEXT_PUBLIC_BASE_PATH=/portfolio npm run build
NEXT_PUBLIC_BASE_PATH=/portfolio python3 scripts/verify-pages.py
```

### Troubleshooting and rollback

- **No workflow run** — Check that GitHub Actions is enabled and that the workflow is committed at `.github/workflows/deploy.yml` on the default branch. If you rename that branch, update both branch filters in the workflow.
- **A check fails** — Open the failing step in **Actions**. For an npm lockfile mismatch, update the lockfile alongside the intended dependency change and rerun `npm ci`. For a missing asset, check its path and filename capitalization in the exported files.
- **Deploy reports a permissions or Pages error** — Verify the Pages source is **GitHub Actions** and that any `github-pages` environment branch rules allow `main`. Approve the deployment if the environment requires a reviewer.
- **Site or styling returns 404** — Open the environment URL from the successful deployment. Inspect the artifact for `index.html`, `404.html`, and `_next/` at its top level. If the repository name changed, run the workflow again to rebuild asset URLs.
- **Rollback** — Find the first unwanted change using the commit links on the deployment runs. On an up-to-date `main`, use `git revert <bad-commit-sha>` for an ordinary commit, or `git revert -m 1 <merge-commit-sha>` for a merged pull request. Revert multiple changes newest first. Push the revert, or merge it through a pull request if branch protection requires review. The pipeline validates and deploys the restored source.
