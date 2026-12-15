> Historical notes only. For the current simplified invitation, see `REFINED_INVITATION.md`. The opening screen and intro video described below are no longer used.

# Anjani & Vihan | Catholic interactive invitation

This is the approved feature-only update to `Invitation-main (2).zip`. The original Next.js application, content, section order, wedding details, Catholic theme, personal assets, and RSVP implementation remain intact. This document supersedes older implementation notes in `INVITATION_UPDATE.md` where they conflict with this update.

## Run or deploy

1. Extract the complete source ZIP. For the changes-only ZIP, back up your project and extract into the existing project root (the directory containing `package.json`), allowing only the listed source files to be replaced. Do not apply both packages.
2. Use Node.js 22.16 or a supported newer Node.js version; the original Next.js project requires Node >=20.9, and the supplied standalone test script uses Node's TypeScript stripping support.
3. Run `npm ci` to install the original locked dependencies.
4. Run `npm run dev`, then open the local URL printed in the terminal. The first screen remains the lace invitation, followed by the original intro video. Skip remains available.
5. Once Next.js generates its route types, run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`. `npm run start` serves the successful production build.
6. Deploy the project to your existing Vercel project or preferred Next.js host. Reapply the original RSVP environment variables from your current deployment, if needed. No credentials or `.env` files are included; do not expose them publicly. Do not upload `.next` or `node_modules`.
7. Set the actual deployed URL in `config/wedding.ts` (`siteUrl` is still the source's placeholder), confirm both event addresses and the example calendar event end durations in `lib/calendar.ts` (120 minutes for the Mass, 240 for the reception), and test the live RSVP integration using an agreed test entry before sharing.

## Approved feature additions

- **Opening:** Original lace image and split 3D book-door animation; a small gold-toned cross and joined-ring seal enhances the existing central medallion. The original church intro video, video retry, skip, focus and sequence are preserved. Reduced-motion mode skips animation.
- **Save the Date:** In the existing countdown, pull the golden tassel down or tap/press Enter to reveal the date, Mass time and calendar controls. The countdown remains visible and continues ticking. No existing date information is hidden elsewhere.
- **Programme:** Four swipeable illustrated cards sourced from the existing `wedding.programme`, with arrows, indicators and keyboard Left/Right/Home/End. The original programme timeline and USA zone selector remain. Illustrations are lightweight original SVG stationery, not pictures of the actual venues.
- **Our Story:** The original portrait and lace photo mount are retained with an expandable accessible photo viewer. `config/gallery.ts` accepts extra approved photographs. Only one genuine couple image was available; the other photo-placeholder is deliberately unused. Add additional images under `public/photos/` and add `{ src, alt, caption, position? }` entries; swipe navigation and dots appear automatically when there is more than one image. No relationship milestones were invented.
- **Mass and reception:** Existing cards retain all details, directions, calendar controls and zone conversions, with distinct Catholic line-art decorations. Both original cards still use the same existing reveal component.
- **Music:** Uses the supplied `public/music.mp3`, which is never mounted until the intro is paused/removed. Playback is attempted after the intro; browsers can require a fresh tap. The header play/pause control is always available after opening. Fade-in targets 35% volume over 1.4 seconds where browser-controlled volume is supported; iOS may use system media volume. No additional soundtrack or audio files are included.
- **Calendar:** Existing individual calendar controls remain. The date scroll additionally offers separate Google links and one combined Apple/Outlook-compatible `.ics` file with two events and the original one-day reminder. Google links open one event at a time; the guest chooses whether to save/import.
- **Location:** Original church/reception toggle, addresses, map embeds, directions and date/time information remain. Copy address includes venue name and address, confirms only a successful clipboard write and offers a selected, read-only text field when clipboard access is unavailable. A gentle transition accompanies venue switching.

## Source files changed or added

Changed: `app/globals.css`, `components/wedding-experience.tsx`, `components/countdown.tsx`, `components/event-card.tsx`.

Added: `components/invitation-carousel.tsx`, `components/wedding-art.tsx`, `components/programme-carousel.tsx`, `components/our-story-gallery.tsx`, `components/save-the-date-scroll.tsx`, `components/wedding-calendar-actions.tsx`, `components/background-music.tsx`, `components/copy-address.tsx`, `config/gallery.ts`, `tests/invitation.test.mjs`, and this update document.

Original `config/wedding.ts`, `app/api/rsvp/route.ts`, `components/rsvp-form.tsx`, all original `lib/` files, `app/layout.tsx`, package manifest and lock, and all original public assets remain unchanged. The full source ZIP intentionally excludes the supplied 79+ MB of stale generated `.next` cache, any failed-install `node_modules`, and macOS `.DS_Store` metadata. No source dependencies or font files were added.

## Verification and limitations

- 5 standalone Node tests passed: date/time conversions, combined ICS with two events and reminders, individual Google Calendar URLs, original section order, and presence of the original media/RSVP route.
- 28 original/edited TypeScript and TSX source files transpiled without syntax diagnostics using the available TypeScript compiler. This is not a full TypeScript typecheck.
- Tailwind 4 CSS compilation succeeded with the available offline compiler.
- Offline Chromium component-level tests passed at 360 x 800 and 768 x 1024 using React/ReactDOM from the original archive's generated source maps and locally embedded assets. Next Image, Framer Motion, Lucide icons, maps and clipboard access were adapted or mocked for this harness. Checks included original intro-to-invitation sequence, original section order, tassel drag, two-event ICS download, programme drag/arrows/keyboard, photo viewer and Escape focus return, both venue address copy paths, USA time selector, music playback/pause, and no document horizontal overflow. These tests do not verify the true production Next.js runtime, real clipboard permission prompts, actual touch hardware, Safari/iOS, live Google Maps or live RSVP submissions.
- A full Next.js production build, dependency-resolved typecheck and lint could not run: npm dependencies were not cached and installation did not complete in the restricted environment. The desktop browser check did not complete within the execution limit. Run the deployment checks above on your machine and test on physical iPhone/Android and a desktop browser before publishing.
- No real RSVP was submitted, no deployment was performed, and no wedding information was changed. The supplied photo and music are reused as-is; verify that you have permission to publish the soundtrack and photos.
