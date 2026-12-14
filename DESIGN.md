# Club AGRI — V2 Design System

Use this guide with `AGENTS.md` when changing the V2 website. The section structure follows the user-provided [awesome-design-md collection](https://github.com/voltagent/awesome-design-md). Club AGRI values come from the supplied V2 brief and the two SVG logos in `logo/SVG/`.

The implementation remains the source of truth for exact details: `assets/club-styles.css`, `assets/homepage.css`, `src/club.jsx` and `assets/club-data.js`. Keep this guide aligned when an approved design change is made.

## 1. Visual theme and atmosphere

Present Club AGRI as an independent Rabat sports, nature and leisure club. The latest client screenshot establishes an editorial sports-site direction: a soft off-white canvas, rounded inset video hero, varied image-led cards, spacious white panels and restrained green/gold accents. The activities section remains a dark photographic feature as separately requested.

Keep shapes simple and corners modest. Keep the supplied hero video muted, inline, autoplaying and looping. Use generated illustrative images for the three pack cards and the activities-section background; do not imply they show the actual Club premises. Use `logo hero section.svg` over the transparent video header and `logo general.svg` on solid backgrounds. Do not reproduce the FOS-Agri branding appearing in source schedules.

## 2. Color palette and roles

| Token | Value | Role |
| --- | --- | --- |
| `--green` | `#04423d` | Club identity, membership surface and deep accent |
| `--teal` | `#04423d` | Primary actions, links, focus and interactive accents |
| `--coral` | `#e3c227` | Small highlights and editorial markers |
| `--text` | `#20352e` | Main text on light backgrounds |
| `--muted` | `#65716c` | Supporting text |
| `--line` | `#dbe4df` | Borders and separators |
| `--pale` | `#f3f7f5` | Quiet section and statistic backgrounds |
| white | `#ffffff` | Main page and card surfaces |

Use the tokens by role. Keep text readable over video with the existing dark overlay. Avoid introducing extra bright colors, gradients or dark dashboard-style surfaces without an approved design change.

## 3. Typography

| Language | Typeface | Direction and treatment |
| --- | --- | --- |
| French (`fr`) | Poppins | LTR; Club wordmark and Latin display text |
| Arabic (`ar`) | Tajawal | RTL; set document direction and use logical alignment/spacing |
| Amazigh (`zgh`) | Noto Sans Tifinagh | LTR; preserve the dedicated Tifinagh face |

Fonts are stored locally under `assets/fonts/`. Keep the existing clear hierarchy: bold, large hero title; compact uppercase-style/eyebrow labels; readable body text with relaxed line height. Respect the language-specific sizing already present in the styles, especially Arabic and Tifinagh on small screens. Isolate numbers and Latin names inside RTL text with the existing bidi-safe components.

## 4. Component styling

- Header: transparent over the homepage hero video, white after scrolling and on secondary pages. Swap between the supplied SVG variants. Show all navigation links and no burger on desktop; keep the burger on mobile.
- Hero: inset rounded video frame with a transparent floating header above it, dark readability overlay, white copy low in the frame, two clear actions and the existing scroll cue.
- Sections: alternate white and pale neutral backgrounds. Use a small coral eyebrow marker, simple heading hierarchy and the current centered content container.
- Statistics: three-column desktop strip with restrained separators and prominent green figures.
- Activity cards: one large photo-led tennis feature and smaller deep-green cards over the visible panorama, rounded corners, golden icon tiles, subtle lift and border glow on hover. Keep titles and descriptions readable in white.
- Pack cards: three official packs (Fitness, Aqua, Aqua & Fitness), three columns on wide screens and one on narrow screens. Each uses a full-card generated image of Moroccan men with copy overlaid; the packs section has a pale canvas, not a video.
- Membership: deep-green band with white text, subtle separators and a clear teal primary action.
- Gallery: image-led grid with concise captions. Use the native dialog pattern for the enlarged image and keep dialog content translated.
- Buttons and controls: rounded/pill geometry across routes, Club green or gold for primary actions, and at least 44px control targets (primary buttons are at least 48px high).
- Keyboard focus: keep the visible 3px teal outline and offset defined in the shared stylesheet; never remove focus indication.

## 5. Layout principles

Use the existing centered responsive container, capped at 1320px on very wide displays. Preserve the broad desktop composition and let columns collapse naturally rather than shrinking text or controls excessively. Current section spacing is about 90px vertically on desktop, 65px at tablet widths and 49px on mobile.

Keep section headings, imagery and text aligned to the same container. Prefer a few clear columns over dense dashboard grids. On mobile, keep the content order meaningful and stack text-and-image sections; retain two columns for pack and gallery cards where the existing layout permits.

## 6. Depth and elevation

Use thin borders and surface color to organize most content. Reserve shadows for cards that sit over the packs video and for dialogs. Avoid persistent glass effects, heavy gradients, deep shadows and unnecessary floating panels.

## 7. Design rules

Do:

- Preserve the existing green, teal, coral and neutral roles.
- Use Club AGRI's existing local photographs and documented video assets in their intended sections.
- Keep French, Arabic and Amazigh copy explicit in the shared data model, including labels and accessibility text.
- Use CSS logical properties and correct `dir` behavior for Arabic; keep numeric and Latin sequences readable.
- Respect reduced-motion preferences for interface animation while preserving the requested decorative video playback.
- Keep the nine secondary V2 pages code-native; the user explicitly approved building them on 2026-12-14. Keep schedules and tariffs traceable to supplied documents, with no fabricated calendar events.
- Keep all edits inside the independent Club AGRI V2 project.

Don't:

- Copy another brand's identity from the design collection into Club AGRI.
- Add unconfirmed prices, pack benefits, contacts, dates, legal claims or membership rules.
- Add French fallbacks for missing Arabic or Amazigh strings.
- Add new photos without provenance and publication rights.
- Turn decorative motion into essential information or hide content until an animation runs.
- Build an admin dashboard, backend, authentication or booking without separate scope and source approval.

## 8. Responsive and accessibility behavior

- At 980px and below, use the compact navigation/menu pattern; above that, show desktop links without a burger.
- At 900px and below, reduce multi-column activity, pack and gallery grids to two columns.
- At 600px and below, use the single-column content layouts already defined for activity and text sections; keep pack/gallery grids compact and readable.
- Keep interactive targets at least 44px, visible keyboard focus, semantic buttons/links and usable native dialogs.
- Maintain `prefers-reduced-motion` support for section reveals, hover transforms and smooth scrolling.
- Test the homepage at desktop and mobile widths in French, Arabic and Amazigh; check RTL flow, bidi numbers, focus states and dialog visibility after language changes.

## 9. Agent prompt guide

When implementing a V2 homepage change, follow this design system and `AGENTS.md`. Reuse the existing React components, tokens, local typefaces and shared translation model. Keep the change responsive and accessible, preserve the approved Club AGRI visual language, and update this document only when the visual system itself changes.
