> Historical revision: fixed trim and navigation behaviour are superseded by MOBILE_BORDER_FIX.md.

# Four-sided lace border

This revision restores the original sage-green floral embroidery along both sides of the opened invitation while retaining the fixed dark-olive top and bottom lace trims. The two designs meet at the corners, with horizontal trim layered above the side embroidery. Side borders use their original mirrored image and responsive widths, reserving dedicated space outside the content. The envelope, continuous ivory petals, framed photo, personalised links, RSVP, music, and all other application code remain unchanged.

## Verification
- 15 of 16 source tests passed, including all personalised-link and lace/petal tests. The existing legacy unused-media assertion still fails; unrelated assets have not been removed.
- Isolated Chromium layout checks at 320, 390, 768, 1024 and 1440 pixels verified the four borders, no horizontal overflow, sticky navigation, editable RSVP name, continuous petals, pause/resume and reduced-motion support. This is not a full Next.js integration test.
- Full production build and live RSVP submission were not tested because project dependencies are unavailable in the environment. No dependencies or deployment settings changed.
