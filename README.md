# 12 Scenes x 7 Differences: Twin Harbour Spot-the-Difference, 5 Change Types, 3 Modes, 3 Hints

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![Entry rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/chaidir63/spot-the-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![Entry reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/chaidir63/spot-the-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A cheerful collection of twelve original illustrated postcards, from a sunlit fish market to a quiet clocktower square. Find seven changes in each pair: missing objects, recolours, moves, resizes, and swapped symbols. The game opens directly into an active puzzle, with both pictures and the full journey visible.

## Play

Run with Node.js 22.18 or later, without installing dependencies:

~~~sh
node serve.ts
~~~

Open http://localhost:8080. Game assets, code, SVG illustrations, typography and synthesized audio are all local. No remote requests, fonts, images, libraries, audio files or build step. Desktop layout targets 1280 × 720 or larger.

Click a difference in either picture. Both receive a numbered check ring. Finds earn 100 points plus 20 per streak step. Already found objects never count as mistakes. A wrong mark adds a miss, resets the streak, and costs five seconds in timed modes. Hover to use the magnifier; arrow keys aim it and Enter or Space marks.

Three hints per scene briefly pulse the same unfound region in both pictures, each costing up to 40 points. Three stars require a clean, unhinted solve; two stars allow up to two misses and two hints; otherwise completing the scene earns one. Stars persist in local browser storage. Each completed postcard reveals its stars and next button below the pictures.

| Mode | Rules |
| --- | --- |
| Campaign — C | Twelve scenes in three chapters. Scene clocks of 150, 135 and 120 seconds. Stars on the chapter map; freely revisit any scene. Score and streak start fresh per postcard. |
| Blitz — B | One shared 90-second clock. Score, streak and remaining time carry across completed scenes. Click Next or press N to continue. The clock keeps running while choosing. |
| Zen — Z | All twelve puzzles, hints and scoring, with no time limit or time penalties. |
| Daily Contract | A deterministic scene selected from the current UTC date. Campaign rules, seven changes and three hints. |

| Control | Action |
| --- | --- |
| Mouse / touch | Aim and mark either picture |
| Arrow keys / Shift + arrows | Move reticle 8 / 20 scene units |
| Enter / Space | Mark reticle position |
| H | Hint, 4.5 seconds, up to −40 points |
| C / B / Z | Campaign / Blitz / Zen; starts a fresh run |
| N | Next postcard after completion |
| M | Toggle synthesized sound |
| Tab | Focus boards and buttons |

Sound unlocks on the first interaction. Find arpeggios, a miss thud, hint chimes and the completion fanfare use WebAudio. Reduced-motion preferences suppress CSS motion.

## The postcards

1. Harbour Market — easygoing changes in sunny maritime detail.
2. Buttercup Bakery — warm bread, tea and a striped awning.
3. Observatory Hill — a domed telescope house above the town.
4. Garden Fair — greenhouse panes, trees and a flower stall.
5. Platform Seven — a vintage train and station clock.
6. The Beach Pier — sails, an ice-cream stall and a parasol.
7. The Reading Room — patterned bookshelves and a reading table.
8. Applewood Farm — orchard trees, a barn and a sheep.
9. Moonlight Carnival — a Ferris wheel and a striped pavilion.
10. Canal at Dusk — canal houses, a bridge and a little boat.
11. Mountain Post — alpine roofs and a snowy peak.
12. Clocktower Square — muted tones and the town's final secrets.

Each postcard has its own composition: a full-width train under a canopy, a receding timber pier, a wall of open bookshelves with a ladder and globe, a gambrel barn and orchard, a Ferris wheel above striped tents, diagonal canal banks, an alpine chalet, and a central clocktower square. The paintings contain 208–639 individual shapes per scene. Both panels share the same framing and identical background art.

Chapter 1 preserves all v1 target positions, sizes, colours and mutation patches, checked against a baseline fixture. Mean target scale falls from 0.9730 to 0.6500 to 0.4575 across the chapters; later moves shrink to 14 and 9 scene units, and resizes to 23% and 16%. Similar neighbouring objects and finer colour changes add difficulty while hit radii stay at least 17 scene units.

Finds now produce paired expanding rings, particles and a larger type label. The four screenshot stages pause that actual find animation in its visible middle frame, even after a subsequent hint or miss. Hints have thick dashed rings and explicit HINT labels in both panels. Low-time Blitz adds a red viewport border and a countdown card without shading either picture.

## Source structure

| File | Responsibility |
| --- | --- |
| game/src/scenes-data.js | Twelve palettes, layouts, object lists and mutations; date seed |
| game/src/difference-engine.js | Generate changed panel, hit regions, scene proof |
| game/src/game-state.js | Immutable apply(state, move), score, time, stars and modes |
| game/src/svg-primitives.js | SVG shapes, palette constants and architectural motifs |
| game/src/prop-art.js | Reusable object and symbol painters |
| game/src/scene-art.js | Twelve distinct scene compositions and panel SVG assembly |
| game/src/panel-renderer.js | Two pictures and synchronized found / hint markers |
| game/src/hud-renderer.js | Remaining counter, clock, stars, modes and daily board |
| game/src/input-controls.js | Mouse, touch, keyboard and magnifier |
| game/src/feedback-effects.js | Pop, particles, floating labels, red X and confetti |
| game/src/sound-synth.js | Small local WebAudio instruments |
| game/src/shot-staging.js | Four reproducible states assembled with actual moves |
| game/src/main.js | Boot, timer, render scheduling and local star persistence |
| game/style.css, game/theme.css | Postcard layout, colour system, interaction animations |
| scripts/test.mjs, scripts/test-feedback.mjs | Solver, state, scene landmarks, density, chapter-1 baseline, subtlety and paused-effect tests |
| scripts/capture.mjs | Chromium screenshots and real-input browser assertions |
| scripts/verify.mjs, scripts/verification-utils.mjs | Offline/integrity checks, capture provenance, screenshot caps and reproducible dossier builds |

The original object list is the single source for both panels. The changed panel applies precisely seven declared patches to seven unique objects. The validator checks changed IDs, allowed fields for each type, edge safety, type coverage, and byte-identical undeclared objects. Tests also prove each mutation changes actual painted SVG. No hand-authored second picture can introduce an accidental eighth difference.

## Verify and capture

~~~sh
node scripts/test.mjs
node scripts/capture.mjs --file
node scripts/verify.mjs
MAKEFUN_OUTPUT_DIR=out node main.ts
~~~

Capture uses playwright-core (with the supplied runtime fallback), /opt/meta-chromium/chrome, a 1280 × 720 viewport, and JPEG quality bounded to 256 KiB per file. It serves game/ on a temporary loopback port. The immutable WebGL domain policy is passed through when present on this image. A --file option avoids a listening server and uses Chrome's local-file access flag for the same game files.

The capture script performs actual mouse finds and misses, arrow-key aiming and Enter, H hints, mode changes, seven-find completion, N advancement, chapter selection and Daily Contract selection. It additionally solves all twelve scenes with 84 real mouse finds across both panels and checks staged counters and markers, frozen particles/rings/type labels, paired HINT labels, Blitz pressure, browser errors, external requests, viewport bounds, decoded JPEG dimensions and byte caps. A capture report binds successful browser evidence to the game and capture-tool source fingerprint and each image hash; stale v1 images cannot pass as fresh v2 evidence. shots.json records cover, deep hunt, chapter map and low-time Blitz queries. Each stage is produced by apply(); map stars are earned with 28 real solver moves.

main.ts copies the static game and real captures to MAKEFUN_OUTPUT_DIR and uses the unchanged vendored make.fun dossier builder. scripts/verify.mjs builds two output directories and compares dossier bytes and SHA-256 after screenshot capture succeeds.

## V2 verification in this build environment

The pure Node suite passes all twelve scenes: 168 solver finds on both panels, 84 full-campaign finds earning 36 stars, 168 off-centre hit checks, 84 painted mutations, twelve scene-family landmark and density checks, the locked v1 chapter-1 baseline, decreasing target scales and colour deltas, and all four screenshot stages. The effect harness checks 24 paused particles, two expanding rings and one real type label in every stage; this is not a browser-rendering claim. All twelve SVG scenes were separately parsed and rasterized for local artwork review.

Fresh v2 browser evidence was captured by the orchestrator outside the builder sandbox: scripts/capture.mjs --file passes the full playtest (84 real mouse finds across all 12 scenes, keyboard, hint, miss, modes, map, Daily Contract) and recaptured all four screenshots at 1280x720 under the 256 KiB cap, with 0 external requests and 0 browser errors. scripts/verify.mjs passes, including two byte-identical dossier builds. See VERIFICATION.md for measured numbers.

MIT licensed. Built for [make.fun](https://make.fun), repository chaidir63/spot-the-difference-game.
