import { create } from "zustand";
import { persist } from "zustand/middleware";

const useMusicStore = create(
  persist(
    (set) => ({
      songs: [],
      activeSong: null,
      isPlaying: false,
      theme: "dark",
      genre: "pop",

      setSongs: (songs) => set({ songs }),
      playSong: (song) => set({ activeSong: song, isPlaying: true }),
      togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),
      toggleTheme: () =>
        set((s) => ({ theme: s.theme === "dark" ? "light" : "dark" })),
      setGenre: (genre) => set({ genre }),
    }),
    { name: "spotify-week6" }
  )
);

export default useMusicStore;
