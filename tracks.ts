export type Track = {
  id: string;
  title: string;
  artist: string;
  /** Path under /public, e.g. /covers/ghar.jpg — drop your own art in. */
  cover: string;
  /** Path under /public, e.g. /audio/ghar.mp3 — drop your own audio in. */
  src: string;
  /** Duration in seconds. Swap for the real runtime once audio is wired up. */
  duration: number;
};

/**
 * TODO: fill in real `artist`, `cover`, `src`, and `duration` values.
 * Titles below are kept as given; everything else is a placeholder so the
 * player has something honest to render before your assets land.
 */
export const tracks: Track[] = [
  { id: "ghar", title: "Ghar", artist: "Add artist", cover: "/covers/placeholder.jpg", src: "/audio/ghar.mp3", duration: 214 },
  { id: "zakir", title: "Zakir", artist: "Add artist", cover: "/covers/placeholder.jpg", src: "/audio/zakir.mp3", duration: 198 },
  { id: "tu-hoti-to", title: "Tu Hoti To", artist: "Add artist", cover: "/covers/placeholder.jpg", src: "/audio/tu-hoti-to.mp3", duration: 231 },
  { id: "tu-aisa-kaise-karu", title: "Tu Aisa Kaise Karu", artist: "Add artist", cover: "/covers/placeholder.jpg", src: "/audio/tu-aisa-kaise-karu.mp3", duration: 205 },
  { id: "chann-chadeya", title: "Chann Chadeya", artist: "Add artist", cover: "/covers/placeholder.jpg", src: "/audio/chann-chadeya.mp3", duration: 267 },
  { id: "ajj-din-chadeya", title: "Ajj Din Chadeya", artist: "Add artist", cover: "/covers/placeholder.jpg", src: "/audio/ajj-din-chadeya.mp3", duration: 289 },
  { id: "taare", title: "Taare", artist: "Add artist", cover: "/covers/placeholder.jpg", src: "/audio/taare.mp3", duration: 223 },
  { id: "cold-mess", title: "Cold Mess", artist: "Add artist", cover: "/covers/placeholder.jpg", src: "/audio/cold-mess.mp3", duration: 240 },
  { id: "us", title: "Us", artist: "Add artist", cover: "/covers/placeholder.jpg", src: "/audio/us.mp3", duration: 187 },
  { id: "tu-chahiye", title: "Tu Chahiye", artist: "Add artist", cover: "/covers/placeholder.jpg", src: "/audio/tu-chahiye.mp3", duration: 251 },
  { id: "jahan-mai-jati-hoon", title: "Jahan Mai Jati Hoon", artist: "Add artist", cover: "/covers/placeholder.jpg", src: "/audio/jahan-mai-jati-hoon.mp3", duration: 276 },
  { id: "ravi", title: "Ravi", artist: "Add artist", cover: "/covers/placeholder.jpg", src: "/audio/ravi.mp3", duration: 192 },
  { id: "mai-naiyo-jana", title: "Mai Naiyo Jana", artist: "Add artist", cover: "/covers/placeholder.jpg", src: "/audio/mai-naiyo-jana.mp3", duration: 218 },
  { id: "supna", title: "Supna", artist: "Add artist", cover: "/covers/placeholder.jpg", src: "/audio/supna.mp3", duration: 203 },
];
