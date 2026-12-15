# Anjani & Vihan — hinged envelope and automatic music

This revision supersedes the opening and music instructions in the earlier editorial, refined and Catholic update documents. All other invitation sections and wedding configuration are unchanged.

## Opening animation

- Exact uploaded olive-green envelope artwork (`public/envelope-olive.webp`); no added text, separate button, or intro video on the closed cover.
- The whole envelope is clickable and keyboard accessible. A tap initiates music and a 2.2-second animation: the sealed flap rotates around its top fold, the front pocket remains stationary, and an ivory invitation card with the couple's names and a small cross emerges from inside. The opened envelope fades to the existing invitation. The envelope itself never slides upwards.
- The open envelope is simulated from layered CSS using the supplied artwork, a shaded lining, hinged flap and an ivory card. The original photograph remains unchanged. Reduced-motion preference bypasses the animation.

## Background music

- Included local audio: `public/audio/wedding-instrumental.mp3`, **Together, by Grace**, an original 76-second piano-and-strings instrumental synthesized for this invitation (no external recording or samples). The tap calls audio playback synchronously, with a 1.2-second fade-in to 50% player volume and continuous looping. The header music control pauses/resumes playback. No Apple Music player, third-party iframe, video or subscription is required.
- The original instrumental is a substitute, not the selected commercial English song. To use The Vow (Wedding Version) by Brian Nhira featuring Nathan Jess, obtain an authorised copy, save as `public/audio/the-vow.mp3` and configure `NEXT_PUBLIC_WEDDING_MUSIC_URL=/audio/the-vow.mp3` in `.env.local` or Vercel settings, then rebuild. The bundled instrumental is the fallback when a configured recording fails. Browser policies/device settings may still block playback; the header play control allows the guest to retry. No commercial recording is supplied.

## Run and deploy

Use Node 20.9+ (22 recommended). Extract the complete ZIP, open `Invitation-main`, and run `npm ci`, then `npm run dev`. Before deployment, run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`. Retain existing RSVP environment settings and verify the live RSVP backend; do not overwrite credentials.

## QA

- All eight Node regression tests passed. 30 TypeScript/TSX files transpiled successfully and Tailwind CSS compiled.
- Offline Chromium component harness passed at 360x800, 768x1024 and 1440x900. Verified the closed cover contains no visible text, envelope image loads, envelope stage coordinates do not move during flap animation, real bundled MP3 starts from the opening click or Enter key, continues after opening, loops, fades in, and pauses/resumes. Verified focus transfer, scroll unlock, photo lightbox, countdown, tassel, calendar files, programme gestures/controls, venue links, mocked clipboard, international guest times, mocked RSVP accept/decline and no horizontal overflow.
- Additional 390x844 tests verified actual bundled MP3 playback with reduced motion and fallback from an invalid custom recording.
- Inspected mobile and desktop opening screenshots. A short MP4 preview uses frames sampled from the actual CSS animation in the component harness and the bundled original music.
- The original envelope, photo, wedding configuration and RSVP API files are byte-identical to the editorial version. Only opening, music, related CSS/configuration, tests, documentation and the new audio asset changed.
- Limitations: offline harness uses React with Next Image, icon and animation-library stubs; clipboard/RSVP endpoints are mocked. The full dependency-resolved Next.js typecheck, lint and production build, live services and real iOS/Android hardware/browser autoplay settings are not verified. Previous dependency installation was blocked by the environment. The MP3 is a synthesized original instrumental, not a live recording or the commercial song.
