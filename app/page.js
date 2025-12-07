"use client";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    import("../scripts/player.js");
  }, []);

  return (
    <div className="container">
      <h1>Player de Vídeo</h1>

      <div className="video-container">
        <video id="video" controls></video>

        <div id="time-info">
          <span id="current-time">00:00</span> /
          <span id="total-time">00:00</span>
        </div>

        <input type="range" id="progress-bar" value="0" min="0" />

        <div className="controls">
          <button id="back10">-10s</button>
          <button id="forward10">+10s</button>
        </div>

        <div className="controls">
          <button id="prev">Anterior</button>
          <button id="next">Próximo</button>
        </div>
      </div>

      <h3>Playlist</h3>
      <ul id="video-list"></ul>
    </div>
  );
}
