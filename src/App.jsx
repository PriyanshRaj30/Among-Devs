import { useState, useEffect } from "react";

import { GLOBAL_CSS } from "./styles/globalCss.js";
import { TitleScreen, RoleScreen, GameScreen } from "./screens/index.js";

/**
 * Application root.
 * Owns only top-level navigation state (screen + role).
 * All game logic lives in GameScreen and its children.
 */

export default function App() {
  const [screen, setScreen] = useState("title"); // "title" | "role" | "game"
  const [role,   setRole]   = useState("crew");

  // inject global CSS once on mount
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = GLOBAL_CSS;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  if (screen === "title") {
    return (
      <TitleScreen
        onChoose={r => {
          setRole(r);
          setScreen("game");
        }}
      />
    );
  }

  if (screen === "role") {
    return (
      <RoleScreen
        role={role}
        onStart={() => setScreen("game")}
      />
    );
  }

  return (
    <GameScreen
      key={Date.now()}
      role={role}
      onExit={() => setScreen("title")}
    />
  );
}