import useMusicStore from "../store/useMusicStore";

function Player() {
  const activeSong = useMusicStore((s) => s.activeSong);
  const isPlaying = useMusicStore((s) => s.isPlaying);
  const togglePlay = useMusicStore((s) => s.togglePlay);

  if (!activeSong) return null;

  return (
    <div className="player">
      <div>
        Now Playing:{" "}
        <b>{activeSong.trackName}</b> – {activeSong.artistName}
      </div>

      <audio
        src={activeSong.previewUrl}
        controls
        autoPlay={isPlaying}
        style={{ width: "100%", marginTop: 8 }}
      />

      <button onClick={togglePlay}>
        {isPlaying ? "Pause ⏸" : "Play ▶"}
      </button>
    </div>
  );
}

export default Player;
