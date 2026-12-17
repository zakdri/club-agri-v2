# Club AGRI

Independent website for Club de l'Agriculture, Rabat. V2 includes the multilingual homepage and thirteen code-native secondary pages. The Expériences page was removed at the client's request on 2026-12-14.

V2 client preview: https://zakdri.github.io/club-agri-v2/
V2 repository: https://github.com/zakdri/club-agri-v2
V1 reference (kept separate): https://zakdri.github.io/club-agri/

All fourteen pages use React 19.3, with complete HTML prerendered for static hosting. The `.html` files are generated output, not the source implementation; React code lives in `src/`. Install build dependencies once with `npm ci`, then run `npm run build` and `npm run preview` for http://127.0.0.1:4180/. The generated site requires no production server or installed dependencies. Opening `index.html` directly remains supported.

Edit homepage React components in `src/`, shared content in `assets/club-data.js`, and homepage styling in `assets/homepage.css`. Follow `DESIGN.md` for the V2 visual system; `assets/club-styles.css` and `assets/homepage.css` are the implementation. Run `node scripts/build-pages.cjs` (or `npm run build`) after source edits to refresh the HTML and `assets/club-react.js`; never edit that bundle by hand.

On Windows, double-click `push.bat` from this project folder to commit and push project changes to the V2 `main` branch. It checks the V2 remote and working branch before publishing, and leaves loose source videos and Word documents unstaged.

The hero plays the client-approved stock-footage montage with native muted autoplay and inline looping. The former introduction section is removed, and the packs section uses generated illustrative images instead of the football background video. The activity section uses a generated illustrative panorama. No generated scene is presented as a photograph of Club AGRI's actual premises. Section animations use the browser's Web Animations API and IntersectionObserver and continue to respect reduced motion.

`npm run package` prepares `dist/` with only the generated pages and required assets. The GitHub Pages workflow builds and publishes that folder on a push to `main`. Project notes, the original Word brief, raw duplicate video inputs, and QA files are excluded from the website artifact. All pages retain `noindex` for client review.

The thirteen secondary V2 pages use the same React Header, Footer, LanguageProvider and page shell as the homepage. Schedules, pack benefits, entrance fees and annual prices are rendered from shared content transcribed from client-supplied posters; source caveats are recorded in `docs/V2_SOURCE_REVIEW.md`. The regulations page renders the complete Arabic text extracted from the client Word file, without altering its numbering, plus machine-translation drafts in French and Tamazight; the original Word file is not published because it contains author metadata. The legal page names FOS-Agri as editor per the client's instruction and gives factual hosting and contact details; the member-space page shows a visual email/password form at the client's request, but no authentication or credential submission occurs. Invented sample testimonials have been removed. `npm run build:pdf` generates the branded, four-page schedule PDF from the static schedule page; `npm run package` includes it. The legacy `assets/club-view.js` and `assets/club-app.js` are retired reference files; neither is used by the build or shipped in fresh deployments.

The Le Club page uses the four already-documented real Club photographs, a source-backed 2022/renovation overview, and links to infrastructure, schedules and membership. The member sign-in card is compact with its content on the right on desktop. Photo reuse rights still need confirmation beyond client preview approval; see `docs/MEDIA_SOURCES.md`.

Read ARCHITECTURE.md, AGENTS.md and docs/CONTENT_REVIEW.md before extending the project. The V2 secondary-page exception was explicitly approved by the client; production content, prices, translations and conditions still require review.

Nothing in this project modifies the FOS-Agri website. Its Club button will be updated separately when this site is ready and published.
