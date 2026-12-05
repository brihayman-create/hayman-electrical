# Version 1.2 patch
Upload the extracted files to their existing GitHub paths. This patch changes **src/app.js**, **sw.js**, **scripts/build.mjs**, and adds **src/lighting.js** and **MODULE_1_VISUAL_LESSON_PLAN.md**. Do not delete other existing project files.

IMPORTANT: `src/lighting.js` must be uploaded to the `src` folder, and `scripts/build.mjs` to `scripts`. The updated build script copies the new module into Cloudflare's `dist` directory. If the build script is not replaced, the site will deploy without `src/lighting.js` and the application will not load.

After committing, verify Cloudflare's successful deployment, then open the site on Pixel and iPhone. Test Learn Mode, Challenge Mode, separate progress, speaker buttons, and existing practice questions. Existing `localStorage` question progress is retained. Back up progress first as a precaution.

The learning simulator and answers are prototype educational content. They are not a substitute for supervised electrical work or verified Ontario code instruction.
