# Club AGRI — Architecture

## Scope

Independent static website at `D:\Club Agri`. FOS-Agri is a read-only design reference. Do not edit its site or add the Club link until the client asks after completion.

V2 contains the homepage and thirteen secondary pages after the client's approval and later request for news, offers, infrastructure, member-access and legal routes. The Expériences page was removed. The website remains static and independent of FOS-Agri.

## Technology

All fourteen pages use React 19.3 following the user's migration request on 2026-10-12. React and React DOM provide shared components, state and hydration; esbuild compiles JSX at build time. HTML files are prerendered build output, not hand-authored page implementations. The output remains static, with no backend, database, registration, payment or booking system. Relative paths support GitHub Pages subdirectory hosting and opening index.html directly. No runtime CDN is required.

## Files

```text
index.html                  Generated complete homepage
le-club.html                Club overview
packs.html                  Three packs, source benefits and annual prices
prestations.html            Services
cours-plannings.html        Code-native weekly timetables and branded PDF
ecoles-enfants.html         Sports schools
galerie.html                Photo gallery
reglements.html             Client-supplied Arabic regulation with FR/Tamazight drafts
mentions-legales.html        Factual site information; FOS-Agri editor named by client
adhesion.html               Membership information
infrastructures.html        Outdoor, indoor and other Club spaces
actualites.html             Three undated editorial Club stories
offres.html                 Three source-based offers (including 2027 announcement)
connexion.html              Visual sign-in form, no account backend or credential submission
assets/club-data.js          Shared IDs, FR/AR/ZGH content, activity metadata
assets/rules-ar-2025.json    Extracted Arabic regulation text
assets/rules-translations.json  FR/Tamazight machine-translation drafts
src/club.jsx                React homepage and reusable header/footer/page shell
src/pages/v2-page.jsx       Code-native secondary content and schedule tables
src/language.jsx            Shared translation context and bidi-safe text
src/motion.jsx              Accessible reveal, counter and scrolling helpers
src/video-background.jsx    Direct muted autoplay/loop hero video without controls
src/main.jsx                Hydrates every prerendered React page using its stable ID
assets/club-react.js         Generated production bundle, do not edit manually
assets/homepage.css          V2 homepage and shared visual styles
assets/videos/              Approved stock-footage hero montage and retained video sources
assets/club-view.js          Retired reference renderer, not built or deployed
assets/club-app.js           Retired reference behavior, not built or deployed
assets/club-styles.css       Independent responsive visual system
assets/images/              Local photographs, documented provenance
scripts/build-pages.cjs     React prerender, bundle and static HTML generation
scripts/extract-rules.py     Extracts the Arabic regulation from a supplied DOCX
scripts/translate-rules.py   Generates review-only regulation translations
scripts/build-schedule-pdf.cjs  Headless print of the shared timetable to PDF
scripts/serve.cjs           Local preview only; not a production backend
docs/CONTENT_REVIEW.md      Missing data and editorial/translation validation
docs/MEDIA_SOURCES.md       Photo origin and publication requirements
DESIGN.md                   V2 visual system for consistent future changes
qa/                         Local verification evidence (ignored by Git)
```

## Data and rendering

Each item has one stable ID and explicit French, Arabic and Amazigh labels/content. There are no independent language-specific item arrays and no French translation fallback. Brand and pack names remain unchanged.

The Node build prerenders complete French HTML for every route from the same React component tree used in the browser. React hydrates that tree and updates language/UI state without replacing the page or restarting video elements on language changes. Images, timeline, statistics and all 14 activities remain available without JavaScript on the homepage. The thirteen V2 secondary pages render through V2Page.

Menu routes, filters, packs, schools and media come from the shared data file. Edit source files, then run `node scripts/build-pages.cjs`; do not hand-edit generated HTML.

## Languages and accessibility

French `fr` and Amazigh `zgh` use LTR. Arabic `ar` uses RTL with logical CSS properties. Numbers are isolated in LTR bdi elements. Every user-facing control and accessibility label is translated. Store language under the Club-specific localStorage key `club-agri.language`.

Use native dialog elements for menu/gallery, visible keyboard focus, minimum 44px targets, semantic controls and reduced-motion support. No invisible global search triggers.

## Visual direction

White backgrounds, Club green and gold accents. Typography uses Poppins, Tajawal and Noto Sans Tifinagh stored locally. The hero uses the client-approved stock-footage montage, autoplaying and looping; packs and activities use generated illustrative images after the 2026-12-14 revision. Section animations retain reduced-motion support. No unofficial Club emblem is invented.

`DESIGN.md` expresses this implemented Club AGRI visual system as agent-readable guidance for the V2 workstream. It is based on the project's own components and CSS, using the structure of the user's supplied DESIGN.md collection; it is not a copied third-party brand design.

## Approval and publication

All pages are noindex during review. The user requested a GitHub Pages client preview and confirmed permission to publish the current photos/videos on 2026-10-12. Only generated HTML and required assets enter the Pages deployment artifact. No external registration or invented prices/documents. The three news stories are undated editorial summaries of documented Club spaces, not invented events. V2 secondary pages contain code-native draft content after explicit approval. Additional contacts, future legal pages and Arabic/Amazigh translations still require review before a final production release.

The V2 preview is maintained in the separate public repository `zakdri/club-agri-v2` and published at `https://zakdri.github.io/club-agri-v2/`. The original V1 repository and preview remain independent and unchanged. Future preview work should be committed and pushed from the V2 working branch.

## Commands

`npm ci` installs the three approved packages using the lockfile.

`node scripts/build-pages.cjs` generates the fourteen pages and bundles the React site. `npm run build` invokes it.

`node scripts/serve.cjs 4180` starts an optional localhost preview. The site also opens directly using index.html; no server is necessary for normal use.

Keep commits focused and summarize changed files. Stop after homepage review delivery until the client validates content and visual direction.
