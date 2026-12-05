# Hayman Electrical v1.6 | Curriculum-first homepage

## Full replacement files (no snippets)
- Root: `index.html`, `sw.js`
- `curriculum/`: `index.html`
- `training/`: `index.html` (new folder)
- `scripts/`: `build.mjs`

Upload these five files to their exact GitHub paths. Do not delete other files.

## Result
- Opening the main website redirects to `/curriculum/`, making the 309A learning path the default home.
- The curriculum dashboard keeps **Continue Learning** prominent.
- A secondary **Practice Lab** card opens `/training/`, where the original Lighting Circuit Lab, practice questions, settings and progress remain available through the existing `src/app.js`.
- No existing `src` files or browser storage keys are changed.

## Test after deployment
1. Root URL opens curriculum dashboard.
2. `Continue Learning` opens `/math/`.
3. `Practice Lab` opens `/training/`.
4. Lighting Circuit Lab opens, switch works, and previous progress remains.
5. Back to Curriculum Home works.
6. Check on Pixel and iPhone; if old homepage remains, close/reopen and refresh to update service worker.

This is a navigation update, not new electrical teaching content. Preserve a GitHub commit backup for rollback.
