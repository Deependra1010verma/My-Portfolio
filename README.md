# Deependra Verma’s portfolio

A React and TypeScript portfolio built with Vite. The home page, four case studies, résumé, and 404 page are generated as static HTML. Browser JavaScript adds email copying, printing, and mobile-menu enhancements.

## Local development

Use Node.js 22.12 or newer and npm. Google Chrome is needed for the browser tests and PDF export.

```sh
npm ci
npm run dev
```

Check the same static files Vercel will serve.

```sh
npm run lint
npm run typecheck
npm run build
npm test
npm run test:browser
npm run preview
```

## Update content

- Edit [profile.ts](src/content/profile.ts) for contact, biography, experience, education, and skills.
- Edit [projects.ts](src/content/projects.ts) for project content, screenshots, evidence links, and résumé bullets. The project order controls the flagship and the case study sequence.
- Use screenshots from isolated demo workspaces or authorized fixtures. Keep image dimensions accurate and add WebP sources for mobile when useful.
- Run `npm run sync:github` to refresh the four approved public repositories in [the research snapshot](docs/github-metadata.json). `npm run sync:github -- --offline` keeps the existing snapshot. Project content and build output do not depend on the GitHub API.
- Run `npm run resume:export` after profile or project changes to update the PDF and plain text from the same editable source. The print template is [Resume.tsx](src/components/Resume.tsx). Check `/resume/`, open the PDF at 100%, verify it is one A4 page, and select and copy its text to check reading order. Run `npm run build` again to copy the new PDF into `dist/`.

## Deploy and roll back

Vercel uses [vercel.json](vercel.json) to build and serve `dist/` with static directory routes. The project requires no runtime environment variables. After approval, create a preview deployment and open the homepage, `/work/careeros/`, `/resume/`, and `/resume.pdf` directly. Refresh the case study, verify the PDF download, and check an unknown URL returns the 404 page. Promote the verified preview only after approval. Current public URL and canonical are set in [profile.ts](src/content/profile.ts). [Vercel Project Configuration](https://vercel.com/docs/project-configuration)

To roll back a future deployment, promote the earlier known-good Vercel deployment or use Instant Rollback. To inspect or build the original project without altering local changes, export the prior revision into a new empty directory with `git archive 93eefea | tar -x -C /path/to/empty-directory`. The original résumé is also preserved in that revision and in the original attachment. [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback)

## Evidence

- [Audit and design decisions](docs/audit.md)
- [Source review and unverified details](docs/sources.md)
- [Browser and performance verification](docs/verification.md)
- [Pre-deployment quality review](docs/final-review.md)
- [Final desktop and mobile visual gallery](docs/screenshots/review/README.md)
- [Before and after screenshots](docs/screenshots/README.md)
