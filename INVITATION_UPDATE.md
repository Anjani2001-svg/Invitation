> Historical notes only. For the current simplified invitation, see `REFINED_INVITATION.md`. The opening screen and intro video described below are no longer used.

# Invitation website — targeted update

This package contains ONLY the changed or added files for the supplied `Invitation-main` project.
It is not a new project. No dependencies, package lock, build artifacts, RSVP API, calendar logic, time-zone logic, or Google Sheets integration have been replaced.

## Apply
1. Back up or commit your current project.
2. Extract this ZIP into the **existing project root**, where `package.json` is located. Allow the existing source files listed below to be replaced. Keep all other files.
3. If dependencies are not installed, run `npm ci` (Node >=20.9).
4. Run `npm run dev` and open the local URL. Before deployment, run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`.

The separate `invitation-code-changes.patch` is an optional human-readable, source-only unified diff. The ZIP already contains the applied source changes. Do not apply both. The new binary assets are in the ZIP.

## Changed source files
- `app/globals.css`: ivory/taupe/espresso palette; original type pairing; ruled editorial layout; image backdrop; envelope opening; video fade; invitation reveal; CSS feather motion; responsive header and form.
- `app/layout.tsx`: preloads both supplied images and the existing video poster; removes the old global wallpaper.
- `components/wedding-experience.tsx`: explicit envelope → opening → video → fade → invitation state; gesture-based playback, Skip, media fallback, scroll lock, music coordination, accessible focus, existing content retained. Replaces the three equal detail cards with a ruled list. Keeps the existing venue selector, links, countdown and RSVP. Moves the music control into the header to avoid covering mobile form controls.
- `components/invitation-feathers.tsx` (NEW): randomised 20 lightweight SVG feathers; 15 visible on mobile, 8 with low-memory/low-core/save-data hints; hidden under reduced motion; paused in background tabs. 8–15-second fall duration.
- `components/event-card.tsx`, `components/countdown.tsx`, `components/usa-time-selector.tsx`: remove shadows, gradients and excessive card framing; retain content, time logic and calendar functionality.
- `components/rsvp-form.tsx`: simpler styling and warmer confirmation text; fixes the existing post-RSVP calendar link from the nonexistent `#events` to `#programme`. Submission logic and API unchanged.
- `components/ornaments.tsx`: recolours the existing sacred emblem to match the warm palette.
- `config/wedding.ts`: only invitation and reception prose/sign-off changed. Names, date, venue, times, addresses, contacts, links, dress code, family names and RSVP requirements retained.

## Media replacement
All paths are relative to the Next.js `public/` folder; never include `public` in a browser URL.
- `public/images/image1.jpg`: supplied first image (lace envelope). Used in `.envelope-door` in `app/globals.css`; preloaded in `app/layout.tsx`.
- `public/images/image2.jpg`: supplied second image (pearls), converted from WebP to high-quality JPEG without resizing. Used in `.invitation-backdrop` in `app/globals.css`; preloaded in `app/layout.tsx`. Its original size is 736 × 1308; `cover` crops according to the viewport, and very large desktop screens will upscale the source.
- `public/videos/intro.mp4`: **temporary copy of your existing `public/church-entrance.mp4` (2.77 seconds)**. Replace this with your actual intro video; no code edits required if the filename remains the same. H.264/AAC MP4 is recommended. The clip is shown with `object-fit: contain` so its proportions remain intact (letterboxing on mismatched aspect ratios).
- `public/church-entrance-poster.jpg`: existing poster, reused for the intro. If you replace the video, also replace the poster with a corresponding first frame, or change `INTRO_POSTER` in `components/wedding-experience.tsx` and its preload in `app/layout.tsx`.
- `public/music.mp3`, `public/couple.jpg`: unchanged.

The video element is loaded before the tap (`preload="auto"` is a browser hint). The tap requests unmuted playback directly; the clip is held at its start until the envelope flaps open and then resumes. Browsers may still restrict autoplay or ignore preloading. A Play video fallback and Skip are provided. Music is attempted only after the clip stops; the header's music control remains available if autoplay is denied.

## Verification performed
- Existing standalone tests (`npm test`): all 15 passed.
- All source TS/TSX in the component, config and lib directories transpiled successfully using the installed TypeScript compiler. This is syntax/transpilation validation, not a full Next.js typecheck.
- Updated CSS compiled with the available Tailwind 4 compiler.
- Offline Chromium component-level harness: ran the actual edited React components using React/ReactDOM from the supplied build's source maps; Next Image, Framer Motion, Lucide icons and external services were adapted/mocked. No production dependencies were changed.
- At 360×800, 768×1024 and 1440×900: envelope-only screen, hidden Skip until video, scroll lock, video and invitation transition, no document horizontal overflow, correct feather counts, countdown, time-zone selector, venue link change, RSVP validation and mocked success response, and music controls passed. Natural clip ending tested at 768px; Skip at 360px and 1440px.
- Reduced-motion, keyboard opening and low-memory (8 feathers) checks passed.
- Real Next.js build and full typecheck/lint could not be run because this environment blocks installing dependencies from npm. Real Safari/iOS, live Maps, the live Google Sheets RSVP integration, full production asset delivery and measured 60 fps were not verified. Perform final checks on your local project and physical iOS/Android devices before deployment.

No real RSVP was submitted during testing.
