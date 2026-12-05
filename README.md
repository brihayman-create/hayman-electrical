# Hayman Electrical

An iPhone-first interactive electrical learning PWA. Starter version for Jack; designed to permit individual accounts later.

## Included
- Mobile-first training dashboard, questions, audio read-aloud, feedback, progress tracking.
- Conservative spaced repetition (extra repetition toggle), short sessions, no timers.
- Offline caching after initial successful visit; Home Screen web app manifest.
- Progress stored locally in the browser, with manual JSON export/import backup.
- No payments, login, analytics, or cloud database in this starter.

## Publish using Cloudflare Workers (Git integration)
1. Upload all files and folders in this starter to the **root** of the private GitHub repository (not the ZIP file).
2. In Workers Git deployment, use **Build command** `npm run build` and **Deploy command** `npx wrangler deploy`.
3. Set the repository root/path to `/`; no environment variables required.
4. Deploy and test the generated workers.dev address before attaching the custom domain.
5. In Cloudflare Worker settings, add `haymanelectrical.ca` as a custom domain after the site works.

## Local checks
`npm run check` and `npm run build`. No third-party dependencies are required for the site build.

## Important content and safety status
The eight starter questions are **original illustrative educational content** covering basic theory and general safety. They are **not certified, not code-rule questions, and not yet professionally reviewed**. Do not publish this as authoritative Ontario code training or use it as instructions for energized work. Obtain qualified electrician review and current primary-source references before expanding or commercializing.

## Future architecture
Keep `src/questions.js` independent of learner progress in `src/storage.js`. Later replace local progress storage with authenticated per-user records, without changing lesson identifiers. Add source metadata and review status to every question. Protect user data and use licensed content where needed.

## iPhone notes
Test with Safari on an actual iPhone. Safari Share > Add to Home Screen. Audio playback may require user interaction. Local browser data may be deleted by iOS, so use backup export.
