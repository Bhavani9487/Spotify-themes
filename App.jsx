import { useEffect } from "react";
import useMusicStore from "./store/useMusicStore";
import Home from "./pages/Home";
import Player from "./components/Player";

function App() {
  const theme = useMusicStore((s) => s.theme);

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <>
      <Home />
      <Player />
    </>
  );
}

export default App;
