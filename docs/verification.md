# Verification report

Checks ran on December 19, 2026 with Node 24, npm 11, and Chrome 159. The redesigned site was measured from the production build on loopback. The original site was measured on its Vercel host. These are lab measurements. Different hosting conditions affect a before/after comparison.

## Build and browser checks

- Clean lockfile install, ESLint, TypeScript, production build, and both content tests passed.
- The Chrome suite exercised six routes at 320, 375, 390, 430, 768, 820, 1024, 1280, 1440, 1920, and 2560 px. It checked 26 local links and ran 12 axe-core WCAG 2.2 AA scans without violations.
- Verified desktop and mobile navigation, keyboard skip and menu controls, 200% layout zoom, reduced motion, case-study URLs on refresh, image links, email copy, résumé download and print, and reload behavior. Separate runs covered disabled JavaScript, throttled networking, missing project images, and unavailable webfonts.
- The main walkthrough emitted no console errors and made no requests outside its own origin. The GitHub sync ran successfully against the allowlist and kept the cache in offline mode.
- Verified direct case-study navigation and the home return anchor through Vite’s development server. The redesigned Vercel preview still requires a release check.
- Public repository URLs and linked source files returned HTTP 200. LinkedIn requested authentication, so anonymous profile visibility remains unverified.
- npm reported zero known vulnerabilities after compatible dependency updates and a clean install.
- Automated accessibility checks and keyboard testing were completed. A manual screen-reader session was outside this verification.

## Résumé

The served PDF is one tagged A4 page, with selectable text and eight link annotations. Native PDF extraction confirmed the reading order and the approved Capgemini title and June 2026 graduation. The rendered page at full size was checked for wrapping, margins, contrast and legibility. The plain-text export matches the editable profile and project sources. The original remains available in the original attachment and Git revision `93eefea`.

Rendered browser captures are in [screenshots](screenshots/README.md).

## Lighthouse

Lighthouse 13.9.1, Chrome headless, default simulated mobile throttling and desktop preset. Values are from the homepage. The final mobile measurement was repeated to check the font-loading change.

| Build and viewport | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Original deployed site, mobile | 91 | 84 | 100 | 91 | 3.26 s | 0 | 0 ms | 304.1 kB |
| Final production build, mobile | 100 | 100 | 100 | 100 | 1.35 s | 0 | 0 ms | 163.3 kB |
| Final production build, mobile repeat | 100 | 100 | 100 | 100 | 1.35 s | 0 | 0 ms | 163.3 kB |
| Final production build, desktop | 100 | 100 | 100 | 100 | 0.32 s | 0 | 0 ms | 163.3 kB |
| Final visual review build, mobile | 100 | 100 | 100 | 100 | 1.35 s | 0 | 0 ms | 163.2 kB |
| Final visual review build, desktop | 100 | 100 | 100 | 100 | 0.32 s | 0 | 0 ms | 163.2 kB |

An intermediate Lighthouse run measured 0.145 mobile CLS and attributed it to fonts loading after the hero layout. The final build preloads the critical font files, uses an adjusted local serif fallback, and avoids late webfont swaps and mobile CTA wrapping. Both final mobile runs measured zero CLS. Field INP requires real visitor interaction data and remains unmeasured. Production JavaScript ships 1.45 kB before gzip (0.72 kB gzip).

To reproduce locally, run `npm run build` and `npm run preview`, then use Lighthouse 13.9.1 on the displayed address.

```sh
npx lighthouse@13.9.1 http://localhost:4173/ --chrome-flags=--headless
npx lighthouse@13.9.1 http://localhost:4173/ --chrome-flags=--headless --preset=desktop
```
