# Sahayak Setu illustration handoff

The set uses wide dark outlines, warm colour blocks and simple silhouettes. The same forms carry through from the 48 px sector tabs to the larger picture buttons.

| Asset type | Files |
| --- | ---: |
| Sector icons | 18 |
| Everyday need tiles | 51 |
| Scheme tiles | 122 |
| Places | 14 |
| Papers | 13 |
| Journey steps | 7 |
| Helper expressions | 5 |
| **Total** | **230** |

Scheme tiles follow the local catalogue order. The set includes up to ten schemes per sector, with all available entries included in smaller sectors. Scheme tiles use the manifest's `need` kind and include the original `scheme_id`.

## Files and provenance

- The built-in OpenAI ImageGen tool generated each tile individually. The manifest records the prompt suffix and model identifier. The shared prefix is in [style-prompt.txt](style-prompt.txt).
- The app assets are square 1024×1024 WebP exports at quality 85. Sizes range from 10.0 to 92.1 KB.
- Original 1254×1254 PNG masters retain the generator's embedded C2PA data. They are in `public/illustrations/_masters/`, which Git ignores. Each manifest entry identifies its master and SHA-256. The C2PA signature stays bound to the original PNG. The WebP export has its own SHA-256.
- The manifest includes English, Hindi and Odia alt text. The Odia wording is flagged for native-speaker review.
- [Style reference sheet](style-sheet.png) · [Contact sheet at 96 px](contact-sheet.png) · [Asset manifest](../../public/illustrations/manifest.json)

## Visual review

The proof shows the artwork at 96 and 48 px. It was checked for silhouette clarity, legible subject cues, text, medical symbols, anatomical glitches, generic documents and the helper's identity.

| Regenerated file | Reason |
| --- | --- |
| `sectors/sports_culture.webp` | The first version added people and reduced object clarity at 48 px. |
| `health/pregnancy-care.webp` | The clinic wall included a coral cross. |
| `science_it/digital-literacy.webp` | Strengthened North-East representation with an everyday Assamese woven cloth. |
| `disability/disability-certificate.webp` | The counter displayed a coral cross. |
| `papers/birth-paper.webp` | Replaced the swaddled infant pictogram with an empty cradle to keep this paper illustration object-only. |
| `steps/wait-for-sms.webp` | The first version added a person, leaving the phone too small. |
| `helper/thinking.webp` | The first variant added a dark ring to the peach backdrop. |

All planned asset files are included.

## Style reference sheet prompt suffix

Asset type: style reference sheet. Draw exactly six different independent, square vignettes in a regular three-column by two-row grid on a solid warm cream #fff7ea background. No dividers or labels. Put one complete self-contained illustration in each equally spaced grid cell, with empty cream gutters and room on every side. Top left: adult in a cobalt-and-coral manual wheelchair, self-propelling, side three-quarter view with a clear large rear wheel, front caster and footrest. Top middle: a modest village home with a broad coral tile roof and one clear dark doorway, with a leaf green shrub. Top right: a yellow canvas backpack next to a single bold blue book with an unmarked cover. Bottom left: a grain sack with a clear wheat stalk and simple ration bag. Bottom middle: a dark-skinned Indian woman street vendor in a leaf green sari standing confidently at her marigold produce cart. Bottom right: a small mint and cream clinic with a single large dark green plus, no words; the plus has equal arms. Prioritize thick readable silhouettes, two-tone color blocks, restrained and minimal strokes, crisp edges, and generous whitespace.
