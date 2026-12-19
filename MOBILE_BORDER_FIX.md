# Mobile-friendly four-sided stationery frame

Supersedes the fixed horizontal trim and sticky navigation described in earlier update notes.

- Dark-olive lace is anchored to the actual top and bottom of the opened invitation, with dedicated padding. It scrolls with the document rather than framing the browser viewport.
- Original sage-green side lace remains on both sides and meets the horizontal trim at the corners.
- Navigation stays in normal document flow on mobile and desktop with an opaque ivory background. Anchor and focus scroll margins no longer reserve space for a fixed header.
- No changes to the envelope, photos, continuous petals, music, personalised links, editable RSVP name, or RSVP submission code.

Verification: 15/16 source tests pass, including all five personalised-link and all three lace/petal tests. The pre-existing unused-media assertion still fails; original assets are unchanged. An isolated Chromium layout fixture using the project's CSS and supplied image assets passed checks at widths of 320, 390, 768, 1024 and 1440px, including scrolling to the RSVP form, mobile viewport resizing and reaching the actual footer. This is not a live iPhone Safari test or a full Next.js build. Dependencies are not installed in this environment, so production compilation and the live RSVP service were not verified.
