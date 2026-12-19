# Pre-deployment quality review

The work has a recognizable visual identity in the two-line serif name, warm dark palette, and CareerOS imagery drawn from the product itself. The project pages became more useful once the contribution and source link moved into the first reading area. The site is ready for the owner’s visual review.

| Perspective | Finding and revision |
| --- | --- |
| Senior software engineer | The case studies now give the contribution and source link prominent placement alongside the project overview. The early links make it easier to follow the technical claims back to implementation. The résumé export also exposed a routing bug. Plain-text export had been rerunning prerendering against a homepage that already contained rendered content. It now writes the plain text independently, and the renderer checks that its input still contains the expected template markers. |
| Technical recruiter | The hero now leads with the confirmed Capgemini role, full name, and a short description of the kinds of software Deependra builds. The résumé summary names specific work and the employment row scans in one line. The mobile résumé places project stacks under their names. |
| Hiring manager | All four cases now state ownership before screenshots or diagrams. CareerOS opens with a complete view of the sample study workspace. FaceFlux identifies the illustrated example as a model-free edit, so the screenshot demonstrates its actual scope. Project status labels still distinguish prototypes, local development, and the CareerOS demo. |
| UI/UX designer | The hero uses a complete screenshot in a balanced frame with one clear case-study action. The project gallery makes its full-size action and screenshot one link. Duplicate section labels and placeholder-style introductory copy were removed, and the secondary cards use a consistent preview area. |

The Capgemini start date and responsibilities remain pending confirmation. The latest résumé uses the confirmed role and current status, and retains the June 2026 graduation date. The local portfolio and PDF are available for review. Production publication awaits approval.

The final build passed both content tests, the six-route browser suite at 11 viewport widths, and all 12 axe scans. The print preview was checked against the served A4 PDF, including its selectable text and eight hyperlinks. Lighthouse measured 100 for performance, accessibility, best practices, and SEO on mobile and desktop. LCP was 1.35 seconds on mobile and 0.32 seconds on desktop, with zero CLS in both runs.

[Desktop and mobile visual gallery](screenshots/review/README.md)
