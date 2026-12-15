# Background wedding music

`wedding-instrumental.mp3` is an original piano-and-strings instrumental, Together, by Grace (about 76 seconds). It is generated specifically for the invitation from mathematical oscillators, without external recordings or samples. It plays automatically in a loop when guests open the envelope. No third-party player or streaming account is needed. The header music control pauses/resumes it.

The previously selected commercial song, The Vow (Wedding Version) by Brian Nhira featuring Nathan Jess, is not bundled. To use that exact track, supply an authorised MP3, save it as `public/audio/the-vow.mp3`, set `NEXT_PUBLIC_WEDDING_MUSIC_URL=/audio/the-vow.mp3` in `.env.local` or Vercel's environment settings, and rebuild/deploy. A failure loading a configured track falls back to the original instrumental. Browsers may still block media playback in some settings; the guest can resume it using the header control.
