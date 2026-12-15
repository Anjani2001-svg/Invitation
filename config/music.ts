/** Background audio uses a bundled original instrumental unless an authorised recording is configured. */
const authorisedRecording = process.env.NEXT_PUBLIC_WEDDING_MUSIC_URL?.trim();
export const weddingMusic = {
  title: authorisedRecording ? "Wedding music" : "Together, by Grace",
  audioUrl: authorisedRecording || "/audio/wedding-instrumental.mp3",
  fallbackUrl: "/audio/wedding-instrumental.mp3",
  // Previously selected commercial song; not bundled. Supply an authorised MP3 to use it.
  selectedSong: "The Vow (Wedding Version)",
  selectedArtist: "Brian Nhira feat. Nathan Jess",
} as const;
