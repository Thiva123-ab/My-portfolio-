import { useEffect, useState } from "react";

const LETTERS = "THIVANKA".split("");

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      const remaining = 100 - current;
      const step = Math.max(0.35, remaining * 0.034 + Math.random() * 0.65 + 0.35);
      current = Math.min(100, current + step);

      if (current >= 100) {
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => setDone(true), 520);
      } else {
        setProgress(Math.floor(current));
      }
    }, 34);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`loader ${done ? "done" : ""}`} aria-hidden="true">
      <div className="loader-backdrop-glow" />

      <div className="loader-content">
        <div className="loader-brand">
          <div className="loader-pct">
            <span className="loader-pct-num">{String(progress).padStart(2, "0")}</span>
            <span className="loader-pct-unit">%</span>
          </div>

          <div className="loader-text" aria-label="THIVANKA">
            {LETTERS.map((c, i) => {
              const start = (i / LETTERS.length) * 100;
              const end = ((i + 1) / LETTERS.length) * 100;
              const fill = Math.max(0, Math.min(100, ((progress - start) / (end - start)) * 100));
              return (
                <span
                  key={i}
                  className="loader-letter"
                  data-char={c}
                  style={{
                    animationDelay: `${0.05 + i * 0.05}s`,
                    "--fill": `${fill}%`,
                  }}
                >
                  {c}
                </span>
              );
            })}
          </div>
          <p className="loader-role">FULL STACK DEVELOPER</p>
        </div>

        <div className="loader-hud">
          <div className="loader-meta">
            <span className="loader-status">
              {progress < 30 && "INITIALIZING"}
              {progress >= 30 && progress < 70 && "COMPOSING INTERFACE"}
              {progress >= 70 && progress < 100 && "ALIGNING SYSTEMS"}
              {progress === 100 && "READY"}
            </span>
            <span className="loader-counter">
              <span className="loader-num">{progress}</span>
              <span className="loader-sym">%</span>
            </span>
          </div>

          <div className="loader-bar-wrap">
            <div className="loader-bar">
              <span style={{ width: `${progress}%` }}>
                <span className="loader-bar-glow" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
