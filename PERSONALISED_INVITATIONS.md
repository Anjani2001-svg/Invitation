# Personalised invitation links

## How to use

1. Deploy this project to your existing wedding website, or run `npm ci` and `npm run dev` locally.
2. Open the main invitation URL (no `guest` or `to` parameter) and open the envelope.
3. Scroll below Kindly RSVP and expand **Create a personalised invitation**.
4. Enter the guest's full name and choose **Generate invitation link**.
5. Choose **Copy link** to share it or **Preview invitation** to check it in a new tab. If the browser blocks clipboard access, the link is selected for manual copying.
6. Return to the original main invitation to create another link.

For example, `https://your-wedding-site.vercel.app/?guest=John+Fernando` displays “Dear John Fernando,” and pre-fills **Full name** in the RSVP form. Guests can edit their name if needed. The link creator is not rendered on personalised links, including existing `?to=` links. The generator uses the current deployed address automatically, rather than the placeholder in the wedding configuration.

The original envelope, photos, wedding details, music, and RSVP submission endpoint are unchanged. New animations are short, one-time fades and small movements; reduced-motion preferences are respected.

## Notes

- The link creator is hidden on personalised URLs, not password-protected. Anyone visiting the unpersonalised URL can use it. Names are in the URL, so share links privately. These links do not authenticate guests or limit RSVPs to invited people.
- Generate shareable links from the deployed site, not localhost. Existing Google Sheets RSVP environment variables are still required for actual RSVP submission.
- Tests: `npm test`. All five new personalised-link tests passed. The original archive includes unused legacy media that a pre-existing test expects to have been deleted; these assets have been retained to avoid unrelated changes. The full suite consequently reports 12 passing and one pre-existing failure. The changed TypeScript/TSX files passed syntax checks, but a full Next.js build and browser test could not run because the package registry was inaccessible in the editing environment.
