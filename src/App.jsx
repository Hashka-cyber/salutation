import { useEffect, useState } from "react";
import "./App.css";

const BOMB_TIME = 60; // 1 minute
const XP_REWARD = 25;

export default function App() {
  const [timeLeft, setTimeLeft] = useState(BOMB_TIME);
  const [status, setStatus] = useState("idle");
  const [xp, setXp] = useState(0);

  const [bombsStarted, setBombsStarted] = useState(0);
  const [bombsDefused, setBombsDefused] = useState(0);
  const [bombsExploded, setBombsExploded] = useState(0);

  useEffect(() => {
    if (status !== "running") return;

    if (timeLeft === 0) {
      setBombsExploded((b) => b + 1);
      setStatus("exploded");
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [status, timeLeft]);

  const startBomb = () => {
    setTimeLeft(BOMB_TIME);
    setStatus("running");
    setBombsStarted((b) => b + 1);
  };

  const defuseBomb = () => {
    setXp((x) => x + XP_REWARD);
    setBombsDefused((d) => d + 1);
    setStatus("defused");
  };

  return (
    <div className="app">
      <h1>💣 TimeBomb Tasks</h1>

      <div className="top-bar">
        <div className="xp">⭐ XP: {xp}</div>
      </div>

      <div className="history">
        <h3>📜 Bomb History</h3>
        <p>Started: {bombsStarted}</p>
        <p>Defused: {bombsDefused}</p>
        <p>Exploded: {bombsExploded}</p>
      </div>

      {status === "idle" && (
        <button onClick={startBomb}>Start 1-Minute Session</button>
      )}

      {status === "running" && (
        <>
          <div className="timer">
            ⏱️ {Math.floor(timeLeft / 60)}:
            {String(timeLeft % 60).padStart(2, "0")}
          </div>
          <button className="defuse" onClick={defuseBomb}>
            Defuse / Complete
          </button>
        </>
      )}

      {status === "defused" && (
        <div className="success">
          ✅ Bomb Defused! +{XP_REWARD} XP
          <button onClick={startBomb}>Start Another</button>
        </div>
      )}

      {status === "exploded" && (
        <div className="fail">
          💥 BOOM! You failed this session.
          <button onClick={startBomb}>Try Again</button>
        </div>
      )}
    </div>
  );
}
