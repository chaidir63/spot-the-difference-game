# Verification record

- PASS offline scan: 14 static files, 52224 bytes, 0 network references; all local JS imports resolve and all modules parse
- PASS vendor byte integrity: dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129
- PASS screenshot 1-cover.jpg: 196690 bytes, 1280×720
- PASS screenshot 2-deep-hunt.jpg: 199621 bytes, 1280×720
- PASS screenshot 3-chapter-map.jpg: 207154 bytes, 1280×720
- PASS screenshot 4-blitz.jpg: 199808 bytes, 1280×720
- PASS MAKEFUN_OUTPUT_DIR=out node main.ts: exit 0
- PASS MAKEFUN_OUTPUT_DIR=out-verify node main.ts: exit 0
- PASS dossier byte equality: 1125661 bytes; SHA-256 c4022cc4155ad995c392d87eedea54c175201971ad8b6ae5c2528188559a87c4
- PASS browser playtest (scripts/capture.mjs --file, headless Chromium): first frame in Scene 1 with clock running; real mouse find, empty-space miss (-5s, streak reset), keyboard aim + Enter, H hint, B/Z mode keys, 7 finds for 3 stars, N advances, chapter-map + Daily Contract clicks, all 12 scenes render at 1280 wide with no horizontal overflow, 0 external requests, 0 browser errors.
- PASS logic tests (scripts/test.mjs): all 12 scenes exactly 7 unique mutations across 5 change types, both panels solvable, 168 finds, hint/miss/star/mode rules, full campaign 84 finds / 36 stars.
