# Optional authorised wedding recording

The default music control opens the official Apple Music player for The Vow (Wedding Version), Brian Nhira featuring Nathan Jess, released 7 August 2026. The commercial audio recording is not bundled.

For actual background playback, obtain a recording you are permitted to host on the website, save it here as `the-vow.mp3`, and set `NEXT_PUBLIC_WEDDING_MUSIC_URL=/audio/the-vow.mp3` in `.env.local` (or in Vercel's project environment variables). Rebuild/redeploy. Opening the envelope then initiates playback in the same user gesture, subject to browser policies. The music button can pause or resume the track.

Do not use an Apple Music preview URL as a background audio source or extract audio from streaming services. The official player is optional and may offer preview or full playback depending on the guest's region, browser and subscription.
