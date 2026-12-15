# Verification record

- PASS offline scan: 16 static files, 72775 bytes, 0 network references; all local JS imports resolve
- PASS vendor and complete main.ts byte integrity: dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129 / 5e78308a83617c62d610ceb928560af96cc270c686eea0b333a154dfe819dec0
- PASS logic/art/staging tests: 12 scenes × 7 changes × 5 types; 168 solver finds + 84 campaign finds + 168 off-centre finds; 36 campaign stars; chapter-1 v1 equality; distinct landmarks, density, subtlety, last-find staging; 4-stage paused-effect harness
- PASS existing image cap 1-cover.jpg: 194571 bytes, 1280×720 (freshness checked separately)
- PASS existing image cap 2-deep-hunt.jpg: 194499 bytes, 1280×720 (freshness checked separately)
- PASS existing image cap 3-chapter-map.jpg: 216047 bytes, 1280×720 (freshness checked separately)
- PASS existing image cap 4-blitz.jpg: 210741 bytes, 1280×720 (freshness checked separately)
- PASS fresh browser playtest and 4 v2 captures: 84 real finds, paired markers, frozen particles/rings/type label, paired dashed HINT labels, Blitz pressure, cover 3/7 and 4 LEFT, modes, keyboard, hints, miss, next, map, Daily Contract; 0 external requests/errors
- PASS MAKEFUN_OUTPUT_DIR=out main.ts executed in process; copied game bytes match source
- PASS MAKEFUN_OUTPUT_DIR=out-verify main.ts executed in process; copied game bytes match source
- PASS dossier byte equality: 1163390 bytes; SHA-256 fb8c8fbd8f172962be91d56327b22770bf2f0dde827873186f32820cfdb09a64

Browser evidence is bound to the game source fingerprint and saved image hashes.
