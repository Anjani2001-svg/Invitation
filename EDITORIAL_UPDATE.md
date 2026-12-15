> Historical version: opening and music instructions below are superseded by `HINGED_ENVELOPE_UPDATE.md`.

# Anjani & Vihan — editorial invitation update

This version is based on `Anjani-Vihan-Refined-Wedding-Invitation.zip`.

## What changed

- Opening: the exact supplied 736 x 1206 olive envelope is stored as `public/envelope-olive.webp` (unchanged bytes). It fills the mobile opening view; a narrow mobile viewport may crop the sides to avoid blank bars. On desktop it retains its portrait aspect ratio. The entire image is a keyboard- and touch-accessible button, with an accessible name but no visible text, label, extra icon or decoration. It lifts away smoothly to reveal the invitation. No introductory video is included. Reduced-motion guests get an immediate transition. The invitation behind the opening is inert and scrolling is locked until it opens.
- Portrait: the original photograph stays at its natural 1242:1629 aspect ratio and is displayed with `object-fit: contain`, 3px corner rounding, an unobtrusive shadow and no arch, gold frame, leaf ornament or floating expand icon. The photograph sits beside the names on desktop and beneath them on mobile. It is clickable/tappable to view full-size, with a small hover zoom on pointer devices and a scroll-based reveal. No artificial image filters or recolouring. Caption: "Together, by God's grace." The cross above the names remains. The pearl background is quieter behind the hero.
- Music: the previous `public/music.mp3` is removed. The new selected song is **The Vow (Wedding Version)** by Brian Nhira featuring Nathan Jess, released 7 August 2026. The compact Music control opens its official Apple Music player on request; no third-party player loads on the closed envelope. A link to the official song is also provided. The official player is not automatic background audio, and playback depends on region, browser and subscription. Live embed playback was not verified.
- Optional authorised audio: to play the song in the background from the opening tap, put an authorised recording in `public/audio/the-vow.mp3`, copy `.env.example` to `.env.local`, and uncomment `NEXT_PUBLIC_WEDDING_MUSIC_URL=/audio/the-vow.mp3`. For Vercel, add the same public environment variable in project settings, then rebuild/deploy. Opening the envelope initiates audio from the guest gesture, subject to browser restrictions; the header music button pauses or resumes it. The commercial recording is not bundled. If configured audio fails, the official player remains available. See `public/audio/README.md`.
- No changes to the wedding names, date, parents, times, venues, directions, contacts, RSVP submission endpoint, calendar logic, countdown, programme cards or international guest controls. Previous update documents are historical; this document takes precedence for opening and music behaviour.

Official song: https://music.apple.com/us/album/the-vow-feat-nathan-jess-wedding-version/6791558772?i=6791558774

## Run and deploy

Use Node.js 20.9 or newer (Node 22 is recommended for the included tests). Extract the full archive and work from the `Invitation-main` directory.

```sh
npm ci
npm run dev
```

Before deployment run:

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

Retain your existing deployment/RSVP environment configuration and verify a test RSVP against the actual backend. Configure the real site URL in `config/wedding.ts` before sharing. Do not overwrite live environment credentials.

## QA and limitations

- Eight automated regression tests passed (calendar times and combined ICS, section order, assets, RSVP validation, editorial portrait/envelope, music configuration).
- All 30 TypeScript/TSX sources transpiled without syntax diagnostics; Tailwind CSS compiled.
- Verified byte-for-byte preservation of the supplied envelope, original portrait, wedding configuration and RSVP API route against their sources.
- Offline Chromium component testing at 360 x 800, 768 x 1024 and 1440 x 900 passed: image-only envelope opening, Enter key opening, scroll lock and focus handover, original photo aspect ratio and lightbox, tassel drag, compact countdown, calendar downloads, programme swipes/time controls/keyboard, directions links, mocked clipboard, international times, mocked RSVP accept/decline, music player open/close with expected official URL, no horizontal overflow.
- Additional audio tests at 390 x 844 with a synthetic test-only five-second tone: envelope-triggered playback, volume fade-in and pause/resume passed with normal and reduced motion. No test audio is bundled.
- The browser harness used local React assets and stubs for Next Image, Framer Motion and icons. RSVP and the official Apple Music iframe were mocked. The actual full commercial track, third-party player availability, deployed Next.js image/font handling, full dependency-resolved typecheck/lint/build, live external services and physical iOS/Android testing remain unverified. The previous dependency installation was blocked by the environment's network/cache constraints; this update does not claim a production build.

## Changed-files package

The full source ZIP is recommended. If applying the separate patch ZIP, copy its contents into the existing refined project and manually delete the old `public/music.mp3` file. `.env.example` is documentation, not a configured recording. No actual audio file is provided.
