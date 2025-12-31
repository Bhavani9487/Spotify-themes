import { useEffect } from "react";
import useMusicStore from "../store/useMusicStore";
import { fetchEnglishSongs } from "../services/musicApi";

function Home() {
  const songs = useMusicStore((s) => s.songs);
  const setSongs = useMusicStore((s) => s.setSongs);
  const playSong = useMusicStore((s) => s.playSong);
  const toggleTheme = useMusicStore((s) => s.toggleTheme);
  const theme = useMusicStore((s) => s.theme);

  useEffect(() => {
    fetchEnglishSongs().then((data) => {
      setSongs(data);
    });
  }, []);

  return (
    <div className="home">
      <h1>🎧 Spotify Clone – English Songs</h1>

      <button className="theme-btn" onClick={toggleTheme}>
        Switch to {theme === "dark" ? "Light" : "Dark"}
      </button>

      <div className="song-list">
        {songs.map((song) => (
          <div
            key={song.trackId}
            className="song-card"
            onClick={() => playSong(song)}
          >
            <div className="song-title">{song.trackName}</div>
            <div className="song-artist">{song.artistName}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
