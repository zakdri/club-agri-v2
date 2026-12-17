# Media provenance

## Client preview publication approval

On 2026-10-12, the user explicitly confirmed permission to publish the current photos and both videos and requested a GitHub Pages link for client review. This records the user's permission confirmation; translations and homepage content remain review drafts.

## User-supplied video, 2026-10-12

| Local delivery file | User-supplied source | Use |
| --- | --- | --- |
| assets/videos/club-agri.mp4 | D:\Club Agri\Club AGRI.mp4 | Hero background |
| assets/videos/club-agri-web.mp4 | Optimized, muted derivative of the supplied hero video | Retained former hero background |
| assets/images/club-hero-poster.webp | Still frame from the supplied hero video | Immediate hero poster while video loads |
| assets/videos/football.mp4 | D:\Club Agri\football.mp4 | Packs background |
| assets/images/football-poster.jpg | Frame at 2 seconds from football.mp4 | Packs still-image fallback |

The football clip and poster are retained as source assets but are no longer shown in the V2 packs section after the client's 2026-12-14 revision.

## Hero montage approved for preview, 2026-12-17

The client approved `assets/videos/club-agri-hero-v2.mp4` for the hero after reviewing the all-video montage in `tmp/hero-proposal/club-agri-hero-video-v2.mp4`. The optimized 720p MP4 is muted and about 3.4 MB; `assets/images/club-hero-v2-poster.webp` is its matching poster. The older supplied hero video is retained in the project but is no longer deployed.

The montage uses stock footage, not footage of Club AGRI facilities or verified Club members. No claim is made about the nationality of people visible. Sources: [tennis, Mixkit](https://mixkit.co/free-stock-video/tennis-players-at-an-outdoor-court-869/), [padel, Pexels](https://www.pexels.com/video/aerial-view-of-exciting-padel-match-33444758/), [indoor swimming, Pexels](https://www.pexels.com/video/person-swimming-in-a-pool-8050296/), [garden, Pexels](https://www.pexels.com/video/a-pathway-with-palm-trees-and-flowers-in-the-background-19655513/), [family outdoors, Pexels](https://www.pexels.com/video/a-happy-family-playing-toys-at-the-park-8208424/), [outdoor pool, Pexels](https://www.pexels.com/video/fun-pool-day-with-kids-playing-at-resort-37917365/), [family sport, Pexels](https://www.pexels.com/video/family-playing-at-the-park-6300726/). License terms: [Mixkit Free Video](https://mixkit.co/license/modal/videoFree/), [Pexels](https://www.pexels.com/license/). Confirm no third-party brand or likeness concerns before any final production release.

## Generated V2 illustrations, 2026-12-14

The following four images were generated with the built-in image generation tool for V2. They are illustrative concepts, not photographs of Club AGRI facilities or actual members. The three pack cards depict Moroccan men only, per the client's latest direction. The same pack images are reused on the homepage and packs page; the fourth is a decorative background for the activities section. The interface labels them as illustrations where they appear as content cards.

| File | Use |
| --- | --- |
| `assets/images/pack-fitness-v2.webp` | Fitness card |
| `assets/images/pack-aqua-v2.webp` | Aqua card |
| `assets/images/pack-aqua-fitness-v2.webp` | Aqua & Fitness card |
| `assets/images/univers-club-v2.webp` | Activities background |
| `assets/images/tennis-feature-v2.webp` | Featured tennis activity card; generated illustration with a Moroccan adult man, not a photograph of the Club |

Thirteen additional activity-card images (`assets/images/activity-*-v2.webp`) were generated on 2026-12-14 with the built-in image generation tool for Padel, covered pool, fitness, spa, restaurant, outdoor pools, football, omnisport, playground, outdoor gym, giant chess, motel and meeting rooms. The common prompt requested editorial, 3:2 landscape sports-club scenes in warm Rabat light, darker space for HTML text, Moroccan adult men when people appear, no women, text, logos or watermark. These are conceptual scenes, not documentary photographs of Club AGRI or its members. The on-page illustration label was removed at the client's request; provenance remains recorded here.

The user explicitly supplied these clips and requested these placements. The originals remain untouched. The football clip shows children playing in a street; it is used as a lifestyle background, not labeled as footage of the Club's facilities or schools. The identity of all locations and public publication rights for both clips have not been independently verified. Confirm those rights and permissions for recognizable people before public publication. Background videos are decorative, muted and have no audio-dependent content.

## Review photography

The footer's FOS-Agri emblem at `assets/logo/fos-agri.png` was retrieved from the exact logo URL supplied by the client on 2026-12-15 (`https://srv1451411.hstgr.cloud/assets/images/logo.png`). The footer links to `https://fos-agri.ma/` as expressly requested; no FOS-Agri site files are modified.

Local review photography comes from A+E Magazine's article about the renovation of the actual Club de l'Agriculture in Rabat:

https://aemagazine.ma/reamenagement-du-projet-club-dagriculture-a-rabat-aziza-lahrech-architecte/

These photos are genuine photographs of the Club according to that article, not generated images. Local preview use does not establish public reuse rights; obtain permission or replace with client-authorized original photos before publication.

| Local file | Original file in https://aemagazine.ma/wp-content/uploads/2023/11/ |
| --- | --- |
| club-entrance.jpg | CLUB-AGRICULTURE-IMG_20230412_104554-1024x768.jpg |
| club-pool.jpg | CLUB-AGRICULTURE-IMG_20230714_171848-1024x768.jpg |
| club-fitness.jpg | CLUB-AGRICULTURE-IMG_20230531_205144-1024x768.jpg |
| club-cafe.jpg | CLUB-AGRICULTURE-DSC_2558-1024x895.jpg |
| club-walkway.jpg | CLUB-AGRICULTURE-DSC_2585-1024x745.jpg |

The gallery serves optimized `club-entrance.webp`, `club-pool.webp`, `club-fitness.webp` and `club-cafe.webp` derivatives of the corresponding JPEGs above. The original JPEGs are retained for provenance; optimization does not change their source or reuse rights. On 2026-12-15, the generated V2 activity, pack and background WebP assets were recompressed for faster loading without changing their subjects.

Poppins, Tajawal and Noto Sans Tifinagh are served locally from their Google Fonts distribution. Their OFL license files are included in assets/fonts.

Font Awesome Free 6.5.2 is the same icon library already used by FOS-Agri. Its CSS/font assets are vendored for independent offline operation; no package dependency is installed. See assets/icons/LICENSE.txt.
