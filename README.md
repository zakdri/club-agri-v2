# Club AGRI

Independent website for Club de l'Agriculture, Rabat. V2 now includes the multilingual homepage and nine code-native secondary pages, following the client's explicit V2 approval on 2026-12-14.

V2 client preview: https://zakdri.github.io/club-agri-v2/
V2 repository: https://github.com/zakdri/club-agri-v2
V1 reference (kept separate): https://zakdri.github.io/club-agri/

All ten pages use React 19.3, with complete HTML prerendered for static hosting. The `.html` files are generated output, not the source implementation; React code lives in `src/`. Install build dependencies once with `npm ci`, then run `npm run build` and `npm run preview` for http://127.0.0.1:4180/. The generated site requires no production server or installed dependencies. Opening `index.html` directly remains supported.

Edit homepage React components in `src/`, shared content in `assets/club-data.js`, and homepage styling in `assets/homepage.css`. Follow `DESIGN.md` for the V2 visual system; `assets/club-styles.css` and `assets/homepage.css` are the implementation. Run `node scripts/build-pages.cjs` (or `npm run build`) after source edits to refresh the HTML and `assets/club-react.js`; never edit that bundle by hand.

On Windows, double-click `push.bat` from this project folder to commit and push project changes to the V2 `main` branch. It checks the V2 remote and working branch before publishing, and leaves loose source videos and Word documents unstaged.

The hero plays the supplied Club AGRI video; the packs section plays the supplied football video. Both have direct sources with native muted autoplay and inline looping, including without JavaScript. There are no visible video controls or background photos, and neither clip is paused by viewport, connection or motion-preference checks. Playback resumes after returning to the tab or the first visitor gesture if a browser blocks autoplay. Browsers may still suspend hidden tabs or restrict autoplay independently of the website. Section animations use the browser's Web Animations API and IntersectionObserver and continue to respect reduced motion.

`npm run package` prepares `dist/` with only the generated pages and required assets. The GitHub Pages workflow builds and publishes that folder on a push to `main`. Project notes, the original Word brief, raw duplicate video inputs, and QA files are excluded from the website artifact. All pages retain `noindex` for client review.

The nine secondary V2 pages use the same React Header, Footer, LanguageProvider and page shell as the homepage. Schedules and annual pack prices are rendered as HTML from the supplied PDF/PPTX content; source caveats are recorded in `docs/V2_SOURCE_REVIEW.md`. The legacy `assets/club-view.js` and `assets/club-app.js` are retired reference files; neither is used by the build or shipped in fresh deployments.

Read ARCHITECTURE.md, AGENTS.md and docs/CONTENT_REVIEW.md before extending the project. The V2 secondary-page exception was explicitly approved by the client; production content, prices, translations and conditions still require review.

Nothing in this project modifies the FOS-Agri website. Its Club button will be updated separately when this site is ready and published.
