# Ahmed Shetaya - Portfolio

Static site, no build step. Same interactive comic design as the reference, programming themed.

Run: open this folder in VS Code, right-click index.html, "Open with Live Server".
(ES modules need a local server; double-click may block some scripts in Chrome.)

Edit content: src/data/content.js (skills, journey, projects, numbers, certificates, contacts)
and src/data/i18n.js (English and Arabic texts). Photo: assets/personal/ahmed.png. CV: assets/cv/.

## v3 note
The site now runs with a plain double-click on index.html (scripts bundled into src/bundle.js) and also with Live Server. Project screenshots are real captures of the live sites.

## v4 note
Removed the personal photo from the small round DEV GUIDE button (bottom right) - it now shows a chat icon. The sparkle star on the hero photo is bigger and sits a bit lower.

## v7 note
Site is English only (language toggle removed). Contact card restyled. (Voice Tour removed in v10.)

## v9: background music
Music: "Families" by Holizna (HoliznaCC0), CC0 public domain, https://opengameart.org/content/chill-beats-collection . Bundled as assets/audio/ambient-loop.mp3 (96 kbps, fades in/out for a smooth loop). Button "TAP FOR MUSIC" bottom-left starts it; M toggles. Code: src/music.js.
