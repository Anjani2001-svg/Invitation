> Historical revision: fixed trim and navigation behaviour are superseded by MOBILE_BORDER_FIX.md.

> The four-sided lace design in `FOUR_SIDED_LACE_UPDATE.md` supersedes the side-border removal described below.

# Horizontal olive lace and continuous petals

This revision starts from Invitation-Lace-and-Petals.zip and retains the working personalised guest URLs, editable prefilled RSVP name, host-only link creator, wedding information, original photographs, audio, and RSVP API.

## Changes
- The newly supplied dark-olive lace photograph was trimmed to remove blank margins and rotated to make a horizontal, repeating trim. It is used at the top and mirrored at the bottom of the opened invitation. Both edges remain fixed during scrolling; the old side borders are no longer used. The closed envelope artwork is unchanged.
- Ivory petals now drift continuously after opening, rather than stopping after five seconds. Eight on desktop and four on mobile, with staggered 15–21-second paths, no click interception, a discreet footer pause/resume control, and reduced-motion support.
- Removed the white card, its names and cross, and all associated card styles and animation. The original envelope flap unfolds and fades directly into the invitation, with no replacement card or content inserted into the envelope. The transition is shortened to 1.45 seconds, with a 1.6-second fallback.
- The original couple photo has an olive picture frame, ivory mat, fine inner edging and subtle shadow. No extra decorative geometric elements, no change to the original image, and no hover zoom crop.

## Verification
- All five personalised link tests and both updated lace/petal tests pass. The envelope and portrait source checks pass. 14 of 15 total tests pass; the previously existing legacy unused-media-files assertion still fails. Those assets were retained to avoid unrelated changes.
- All three modified TSX files transpile successfully. Isolated Chromium CSS/HTML checks at 320, 390, 768, 1024 and 1440 pixel widths verified no horizontal overflow, fixed borders, sticky header spacing, framed photo, RSVP editability, continuous petals, pause/resume and reduced-motion behavior. These checks are not a full framework/browser integration test.
- The Next.js dependencies are not available in this environment; the full production build and live RSVP submissions were not verified. No dependencies or deployment settings were changed.

Deploy this project using the existing Vercel settings and RSVP environment variables.
