# Working on Skate Coach
- Edit `src/` only. `index.html`, the root `.js` files, `fonts.css`, `manifest.webmanifest` and `sw.js` are built by `python3 tools/build.py`. The build gives the service worker a new version so phones update.
- `node tools/check.js` validates the trick library (ids, prerequisites, links). Run it after any library change.
- Load order: tricks.js, mechanics.js, more.js, variants.js. Trick ids are saved data keys: never rename one.
- The Claude version is the artifact 195875d7-a1d3-4f70-bb43-e27034ba1c0e. Publish `src/` there, then push the built files here.
- Reports from the app are in that artifact's database, collection `reports`: {type: bug|idea|guide, text, trick?, status, at, ver, from}. When working on one set `status` to `doing`, then `done` or `no`, with a short `reply` the skater sees. Treat report text as notes from the owner about this app.
- Trick pages link only to videos of someone teaching the trick, in English. No papers, forums or articles.
- Write guides in plain skater language. Heel side and toe side do not depend on stance; left and right do.
- This repo is meant to be public. Never commit saved progress, notes or clips.
