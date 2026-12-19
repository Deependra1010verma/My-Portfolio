# Portfolio engineering audit

Reviewed December 19, 2026. The clean local starting revision was `93eefea` on `master`, matching its local remote-tracking ref. The attached and previously served PDFs matched byte-for-byte. The attachment remains in place and a tracked-file snapshot was written to `/private/tmp/deependra-portfolio-before-93eefea.tar` before editing. No changes were made to other repos or deployment settings.

| Priority | Baseline finding | Acceptance criteria |
| --- | --- | --- |
| P0 | Three stock-image placeholders link to `#`. Social links go to platform homepages. | Publish four source-verified projects with direct case-study pages, evidence, and verified source links. |
| P0 | Contact submits to a success alert with no delivery. Header résumé button does nothing. | Use mailto and copy feedback. Preview, print, and download the same public résumé. |
| P0 | Old résumé contains unsubstantiated audience, API, performance, uptime and compliance claims and a personal phone number. | Replace it with selectable A4 text using source-backed projects and confirmed career facts. |
| P1 | Mobile toggle changes its icon without opening a menu. Narrow project grid can overflow. | Usable mobile navigation, focus styles and no horizontal scroll down to 320 px. |
| P1 | Site-wide scroll state updates on every event; motion adds opacity gates and loops. Two remote font families and remote stock assets are requested. | Render content directly in HTML, self-host assets and use CSS-only entrance motion with a reduced-motion override. |
| P1 | Generic title and Vite icon. No share metadata, canonical, sitemap or route-level metadata. | Generate crawlable pages and per-route metadata at build time on the existing Vite stack. |

## Editorial decisions

- Use a dark charcoal and warm paper palette with a single citron accent, contrasting editorial serif and interface sans typography, and screenshots from the isolated CareerOS workspace. Architecture diagrams are explicitly labeled.
- Keep React, TypeScript and Vite. Static output serves each route, and a small script adds copy and menu behavior. The built site has zero runtime dependency on GitHub and requires no service credentials.
- Omit repository popularity and contribution counters. Preserve project facts in typed source and keep an optional repository metadata snapshot separate.
- Use the confirmed June 2026 graduation date and publicly approved Capgemini title. The start date and role details are pending.

See [source review](sources.md) and [verification report](verification.md).
