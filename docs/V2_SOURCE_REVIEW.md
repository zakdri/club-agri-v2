# V2 source review — 2026-12-14

The client approved building secondary V2 pages and asked that the supplied prompt be used alongside the original documents. The live project remains **Club AGRI**, independent of FOS-Agri. On 2026-12-15 the client explicitly requested the FOS-Agri logo and clickable affiliation in the footer; this changes only Club AGRI.

## Documents inspected

- `Proposition_structuration_site_Club_Agriculture_v2.pptx`: 13 slides (the pasted prompt says 23). Text and embedded posters were inspected. The three current packs are Fitness, Aqua, and Aqua & Fitness; the four older botanical pack names are not used.
- `planning_piscine Couverte VF CLUB.pdf`: one raster page; weekly indoor-pool timetable transcribed to the schedule page.
- `Planning_FITNESS VF CLUB_compressed.pdf`: one raster page; 16 hourly access slots across seven days transcribed to the schedule page.
- `new planing cours collectifs-1 PLAQUE CLUB.pdf`: one raster page; six daily class rows plus Sunday note transcribed to the schedule page.
- `Pasted text.txt`: used as a V2 brief where compatible with the direct client requests and original planning files.

## Corrections and limits

- The collective-class PDF marks Sunday *Circuit training* without a time. The pasted prompt says “toute la journée,” which the PDF does **not** establish. The site says the time is unspecified.
- The source pool grid has Wednesday `F4` at 11:00 (without a displayed `F3`) and resets to `H1` at 18:00. The code retains those exact labels.
- No dated event calendar or validated booking platform was supplied. No event dates or booking flow are invented.
- The annual pack price table, one-time entrance fees, age restrictions, benefits, and membership conditions were transcribed from the client's poster screenshots. Pricing must be reconfirmed before production use. The 2027 promotion is labelled as a future announcement, not a current offer.
- French, Arabic and Amazigh remain available, as previously requested. Newly visible interface copy has explicit translations rather than French fallback.
- The offers page now presents Padel tariffs, Aqua, and the 2027 announcement from the supplied posters. The three news stories are undated editorial summaries, not fabricated events. A real sign-in requires an account service; the static preview only explains that member access is forthcoming. Five provisional testimonials were expressly requested by the client and remain clearly marked for replacement.

## Secondary deck cross-check, 2026-12-15

The client's written instructions take precedence over the PowerPoint. Slide 1's five-item navigation, flash news, search, sign-in, and nine quick links are represented in V2. Slides 2 and 9's three current packs have separate React detail sections and a price table. Slides 4–8's infrastructure, service and activity groups are represented without borrowing FOS-Agri branding. The client supplied the Club address, phone and Instagram separately on 2026-12-15.

The client's follow-up screenshots explicitly show restaurant open to the public; motel with 13 rooms and 6 suites; meeting capacity 25; infirmary and mosque; four sports schools including Padel; Padel session/lesson rates; provisional Spinning schedule; and the 2027 offer. These facts are included as client-provided draft copy. Still awaiting production validation: accueil hours, school ages/programmes, competition dates, booking process, Padel operator/current tariff validity, 2027 conditions, and real consented testimonial quotations.

## Regulation and legal-notice source, 2026-12-15

The client-supplied `Réglement Club arabe modifié.docx` contains 16 printed chapter headings and 80 article entries. The preview extracts its Arabic paragraphs into `assets/rules-ar-2025.json` and renders them as searchable HTML on `reglements.html`. Duplicate and missing chapter/article numbers in the source are preserved, not corrected without client confirmation. The source DOCX remains outside the website and is not linked publicly because its package contains creator metadata.

At the client's explicit follow-up request, `assets/rules-translations.json` provides French and Tamazight machine-translation drafts for all 257 source fields (514 translations) using the Google Translate drafting endpoint (`ar→fr`, `ar→ber`). The latter is a broad Tamazight service output and must not be assumed linguistically equivalent to Moroccan Standard Tamazight (`zgh`). Every section is a review draft, not an official legal version. The source Arabic is retained separately and never overwritten. A qualified legal and Moroccan Tamazight review is required before production use.

`mentions-legales.html` is explicitly a review-stage draft. It identifies the current GitHub Pages preview host and describes only currently implemented local language storage and inactive member sign-in. Publisher legal identity, registration/representative details, final hosting and privacy disclosures require client and legal review before production; no identifiers were invented.
