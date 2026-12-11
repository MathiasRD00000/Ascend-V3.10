# ASCEND 3.10 — Visual learning & community edition

ASCEND 3.10 builds on the real V3.9 project and keeps the recognizable V3.4 visual direction. It makes guides feel more like a visual learning experience, adds a practical community challenge space, improves product discovery capacity and bundles its new editorial photography locally.

## Run it

1. Extract the ZIP.
2. Open `index.html` in a modern browser, or publish the complete folder to a static host such as GitHub Pages.
3. Existing workspace data remains compatible with the `ascend-progress-v1` local-storage key. V3.10 adds a `community` data object without replacing existing settings or guide progress.
4. On GitHub, upload the *contents* of the extracted folder to the repository root, not the ZIP file itself.

## What's new in 3.10

- **Visual guide studio:** every guide gains an expanded visual introduction, three topic-related image panels, quick chapter navigation and photo-backed practical steps. The guide reader remains based on the original V3.4 chapter system and preserves step completion.
- **Photo-led guide library:** guide cards use relevant locally bundled imagery rather than relying only on abstract illustrations.
- **Community challenge hub:** six starter challenges cover everyday organization, curiosity and learning, comfortable outdoor time, simple care, creative style and gentle screen breaks.
- **Real challenge interactions:** join or leave challenges, record one check-in per day, track personal progress, create a small custom challenge and share challenge instructions through the browser share sheet or clipboard.
- **Small wins journal:** save short reflections locally, then choose to share or delete them.
- **Home discovery:** a community feature card makes the new destination easy to find. Desktop sidebar and mobile navigation both include Community.
- **Product discovery:** guide pages include a shortcut to ask ASCEND to research current products for that topic. The secure API now returns up to eight verified product cards when enough cited options exist.
- **Bundled visual assets:** nine locally stored WebP images keep the new guide and community visuals available without relying on external image hosts.

## Community transparency

This release does not pretend to provide a public social network. Challenge participation and saved notes remain in the user's browser. Users can share challenge instructions and notes externally using their own device's share options. A real public feed, public profiles, comments or likes would require a secure backend, account system, moderation and abuse controls; those are not simulated here.

## AI and product research

The existing assistant and server-side `/api/chat` function are retained. GitHub Pages can host the static interface and local Guide Mode, but cannot run the Node server functions. Live AI and current product discovery require deployment to a compatible serverless host such as Vercel with `OPENAI_API_KEY` configured as a private environment variable. Never put the key in `index.html`, JavaScript or a public GitHub commit.

Product searches use the current web-search integration and direct cited product pages. The API will return up to eight products when it can verify enough alternatives; it returns fewer rather than inventing names, prices, images, stock or links. Prices and availability can change, so the retailer's page remains the source of truth.

See `docs/V3.10-TECHNICAL.md` for deployment and test notes.

## Project structure

- `index.html` — app shell and asset/script loading.
- `app.js`, `guide-catalog.js` — original local-first app and guide catalogue.
- `v3.*`, `v34.*`, `v36.*`, `v37.*`, `v38.*`, `v39.*` — previous application layers, kept for compatibility and original design identity.
- `v310.js`, `v310.css` — new visual guide, Community hub and challenge interactions.
- `assets/*.webp` — bundled visual photography for guide and community areas.
- `api/chat.js`, `api/health.js` — existing secure server-side assistant and product-search endpoints, updated for version 3.10.
- `docs/` — technical notes, changelog and manual test checklist.

## Privacy and safety

- Existing routines, guide progress and preferences remain in browser local storage.
- Community challenges and reflections are local to this browser. Sharing is user-initiated.
- Chat messages are session-only in the current app. When live AI is enabled, recent chat text is sent to the configured AI service through the private server function.
- No photo scanner or face scoring is added. Health and care content remains general education, not a diagnosis.
- Use neutral, supportive guidance. Do not frame ordinary appearance differences as defects or promise that exercises can change bone structure, eyesight, under-eye anatomy or hair growth.
