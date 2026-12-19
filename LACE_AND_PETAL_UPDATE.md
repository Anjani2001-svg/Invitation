> Superseded by `HORIZONTAL_LACE_UPDATE.md`. This file documents the previous version.

# Sage lace and ivory petal welcome

This is based on the working personalised invitation version. The envelope, photographs, colours, music, schedule, RSVP fields/API and invitation link logic have been retained.

- The supplied embroidery is used in `public/images/sage-lace-border.webp`: its blank white margin was trimmed, and the image was mirrored vertically for a continuous repeat. CSS mirrors the right-hand border horizontally. The original sage embroidery is preserved, with a warm ivory backing to match the page.
- Both borders occupy dedicated gutters, including at mobile sizes, and do not overlap clickable or readable content. The envelope cover is unchanged.
- Eight hand-positioned ivory petals drift near the page edges on desktop, four on mobile. They play once after the envelope opens and finish in under five seconds. They never intercept taps or clicks and are hidden for reduced-motion users.
- The main invitation still has the collapsible invitation link generator. Personalised URLs (`?guest=...` and legacy `?to=...`) still hide it and pre-fill the editable Full name field.

Deploy this project in place of the preceding version, using the same deployment settings and RSVP environment variables. No new package dependencies were added.

## Verification
- Both new lace/petal source tests and all five personalised-link tests pass. Overall, 14 of 15 source tests pass; the previously known unused-media-files test still fails because legacy assets were deliberately retained.
- An isolated Chromium CSS preview was checked at 320, 390, 768, 1024 and 1440 pixels wide: the header and name field stayed within the content gutters, no horizontal scroll occurred, the field could be edited, and reduced-motion disabled the petals. This is a layout check, not a full Next.js integration test.
- The edited TSX files transpile. Full framework build and live RSVP submission were not tested because the project dependencies are not available in the environment.
