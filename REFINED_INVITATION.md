# Anjani & Vihan — Refined Catholic wedding invitation

## What changed

This is the simplified version requested after the Catholic interactive update. It supersedes `CATHOLIC_INTERACTIVE_UPDATE.md` and `INVITATION_UPDATE.md` where their descriptions conflict with the current source.

- The page opens immediately on the wedding invitation. The blocking envelope screen, “Tap to open” button, opening sequence, introductory church video, skip/play controls, and video poster preload are removed. The original lace artwork remains in the source archive for reuse.
- The supplied couple portrait is now the centrepiece of the opening: a portrait beneath the names on mobile and a two-column editorial layout on desktop. The church-arch-inspired frame, zoom affordance, full-size accessible photo viewer and optional multiple-photo navigation preserve the original photo. There is no invented story or substitute portrait. To add genuine photos, add files under `public/photos/` and entries in `config/gallery.ts`.
- The family invitation is condensed. Both parents' names, Matthew 19:6, Catholic motifs, and personalised `?guest=` / `?to=` greetings remain.
- The existing countdown shows days, hours and minutes. Pull or tap the tassel to reveal the date; the calendar is accessible independently through one expandable control, with individual Google event links and a combined two-event Apple/Outlook-compatible ICS download.
- The static timeline, separate details navigation section, and separate full-width map section are removed. All four original programme entries remain as a single swipeable carousel with time-selection buttons, previous/next arrows, keyboard controls and screen-reader status. Church and reception timings, venue names and addresses are consolidated into two compact cards with directions and copy-address controls. `#details` and `#location` remain valid deep-link anchors.
- Dress code is retained. The USA time-zone selector and both converted times are inside a collapsed disclosure.
- Background music uses the original `music.mp3` with explicit play/pause. It is not auto-played when the page opens; playback begins with the guest's music-button interaction. Volume fades in where supported by the browser, with a clamped volume value to prevent the negative animation-frame bug found in testing. The original continuous feather animation is no longer mounted; restrained reveals and reduced-motion styling remain.
- RSVP retains name, attendance, guest count (when accepting), optional wishes, validation, submission and success state. The optional phone input is removed from the visible form; its API payload is an empty string, preserving the original field contract. The original RSVP server route, Google Sheets integration, rate limiter and validator are unchanged. The closing section is shorter; contact call links remain.
- Original wedding configuration, couple portrait, music, colour tokens, fonts, date, timings, locations, guest count limits, and all non-video media remain. No replacement photographs or unconfirmed event information were added.

## Run or deploy

1. Use the full refined ZIP in place of the previous version. Extract it, open `Invitation-main/` (the directory containing `package.json`), and run with Node.js 22.16 or a supported newer version:

   ```sh
   npm ci
   npm run dev
   ```

2. After dependencies and Next route types are available, run:

   ```sh
   npm test
   npm run typecheck
   npm run lint
   npm run build
   ```

3. Deploy to your existing Vercel project and retain its existing RSVP environment variables. No credentials or `.env` files are included. The original `siteUrl` placeholder and example event end durations (Mass: 120 minutes; reception: 240 minutes) still require confirmation before publishing. Verify the original venue links, wedding details, phone contacts, and permission to publish the supplied photograph/music.

4. If you choose the changes-only ZIP instead, back up the previous Catholic updated project, extract into its project root, and follow `FILES_TO_DELETE.txt` to remove the old intro video assets. The full ZIP already omits those files. Do not apply both packages.

## QA results

- Six standalone Node tests passed: exact original dates/times and USA conversions; combined two-event ICS and reminders; individual Google Calendar links; new section structure and removed splash/video/embedded maps; retained media/API and removed video assets; simplified RSVP validation and payload compatibility.
- All 28 TS/TSX source files passed TypeScript transpilation (syntax-level, not a dependency-resolved type check). Tailwind CSS compilation passed.
- Offline Chromium component checks passed at **360 × 800**, **768 × 1024**, and **1440 × 900**. Checks covered immediate opening, personalised greeting with mocked query input, photo loading/lightbox/Escape focus return, tassel drag and reveal, three-unit countdown, calendar disclosure and downloaded ICS, programme drag/arrows/keyboard/time selection, both venue direction links, both copy-address controls (mock clipboard), international disclosure and zone conversion, accepted and declined RSVP (mock server with payload assertions), manual music playback/pause, and no horizontal overflow or uncaught runtime errors during those checks. Visual screenshots of the opening screens and key sections were inspected.
- The screenshots are from the offline component harness using React/ReactDOM from the original archive, original supplied photo, fonts and background, compiled Tailwind, and substitutes for Next Image, Framer Motion and Lucide icons. They are useful layout previews, not screenshots of a deployed Next.js production site. Some icon and animation details differ from the production dependencies.
- No live RSVP data was submitted, no external maps were opened, and no deployment was performed. Clipboard permissions, Google Sheets connectivity, actual device touch gestures and Safari/iOS still require live verification. The environment cannot install the full locked dependencies or access the local preview server. Therefore the full production build, dependency-resolved type check and lint remain outstanding. Use the commands above before publishing.
