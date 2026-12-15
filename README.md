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

Every scene has its own palette, backdrop, cargo, target layout and mutation assignment. Later chapters use smaller props, more similar neighbouring objects, gentler colour changes and smaller moves and resizes.

## Source structure

| File | Responsibility |
| --- | --- |
| game/src/scenes-data.js | Twelve palettes, layouts, object lists and mutations; date seed |
| game/src/difference-engine.js | Generate changed panel, hit regions, scene proof |
| game/src/game-state.js | Immutable apply(state, move), score, time, stars and modes |
| game/src/scene-art.js | Original SVG backdrop and object painters |
| game/src/panel-renderer.js | Two pictures and synchronized found / hint markers |
| game/src/hud-renderer.js | Remaining counter, clock, stars, modes and daily board |
| game/src/input-controls.js | Mouse, touch, keyboard and magnifier |
| game/src/feedback-effects.js | Pop, particles, floating labels, red X and confetti |
| game/src/sound-synth.js | Small local WebAudio instruments |
| game/src/shot-staging.js | Four reproducible states assembled with actual moves |
| game/src/main.js | Boot, timer, render scheduling and local star persistence |
| game/style.css, game/theme.css | Postcard layout, colour system, interaction animations |
| scripts/test.mjs | Pure solver, validator, state, art and staging tests |
| scripts/capture.mjs | Chromium screenshots and real-input browser assertions |
| scripts/verify.mjs | Offline, vendor integrity, screenshot caps and reproducible dossier checks |

The original object list is the single source for both panels. The changed panel applies precisely seven declared patches to seven unique objects. The validator checks changed IDs, allowed fields for each type, edge safety, type coverage, and byte-identical undeclared objects. Tests also prove each mutation changes actual painted SVG. No hand-authored second picture can introduce an accidental eighth difference.

## Verify and capture

~~~sh
node scripts/test.mjs
node scripts/capture.mjs
node scripts/verify.mjs
MAKEFUN_OUTPUT_DIR=out node main.ts
~~~

Capture uses playwright-core (with the supplied runtime fallback), /opt/meta-chromium/chrome, a 1280 × 720 viewport, and JPEG quality bounded to 256 KiB per file. It serves game/ on a temporary loopback port. The immutable WebGL domain policy is passed through when present on this image. A --file option avoids a listening server and uses Chrome's local-file access flag for the same game files.

The capture script performs actual mouse finds and misses, arrow-key aiming and Enter, H hints, mode changes, seven-find completion, N advancement, chapter selection and Daily Contract selection. It checks staged counters and markers, browser errors, external requests, viewport bounds, decoded JPEG dimensions and byte caps. shots.json records cover, deep hunt, chapter map and low-time Blitz queries. Each stage is produced by apply(); map stars are earned with 28 real solver moves.

main.ts copies the static game and real captures to MAKEFUN_OUTPUT_DIR and uses the unchanged vendored make.fun dossier builder. scripts/verify.mjs builds two output directories and compares dossier bytes and SHA-256 after screenshot capture succeeds.

## Verification in this build environment

Pure Node tests cover all twelve scenes, 168 finds (all seven on each panel), 84 more finds through the complete campaign, 36 earned campaign stars, 84 actual SVG mutations, twelve distinct layouts, and all four staged states. No browser pass or captured screenshot is claimed: this environment denies loopback sockets with EPERM, and Chromium aborts on a crashpad socket permission error even in file-only mode with the image's required domain policy. Escalation was rejected with "approval request failed".

The three unrelated starter screenshots were removed. No replacement images were fabricated. Capture sizes and a complete final dossier are unavailable until the capture script runs in an environment that permits Chromium. Git metadata is mounted read-only; the requested commits also require an environment that permits repository writes. Nothing was pushed or submitted.

MIT licensed. Built for [make.fun](https://make.fun), repository chaidir63/spot-the-difference-game.
