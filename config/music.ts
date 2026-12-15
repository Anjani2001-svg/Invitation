/** Recent English, faith-centred wedding release. Use the official player by default. */
export const weddingMusic = {
  title: "The Vow (Wedding Version)",
  artist: "Brian Nhira feat. Nathan Jess",
  releaseDate: "2026-08-07",
  officialUrl: "https://music.apple.com/us/album/the-vow-feat-nathan-jess-wedding-version/6791558772?i=6791558774",
  embedUrl: "https://embed.music.apple.com/us/album/the-vow-feat-nathan-jess-wedding-version/6791558772?i=6791558774",
  // Set this only to a recording you have permission to host on the invitation.
  // Example: NEXT_PUBLIC_WEDDING_MUSIC_URL=/audio/the-vow.mp3
  audioUrl: process.env.NEXT_PUBLIC_WEDDING_MUSIC_URL?.trim() || "",
} as const;
