import { useEffect, useRef, useState } from "react";
import "./MatrixRain.css";

export default function MatrixRain() {
  const canvasRef = useRef(null);

  const [color, setColor] = useState("#00ff41");
  const [speed, setSpeed] = useState(40);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let drops = [];
    const chars = "アイウエオカキクケコ0123456789ABCDEF";
    const fs = 14;
    let last = 0;
    let animationId;

    function init() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const cols = Math.floor(canvas.width / fs);
      drops = Array(cols).fill(0).map(() => Math.random() * -50);
    }

    function draw() {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = fs + "px monospace";

      for (let i = 0; i < drops.length; i++) {
        const char =
          chars[Math.floor(Math.random() * chars.length)];

        ctx.fillStyle =
          Math.random() > 0.92 ? "#ffffff" : color;

        ctx.fillText(char, i * fs, drops[i] * fs);

        if (drops[i] * fs > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        drops[i]++;
      }
    }

    function loop(ts) {
      animationId = requestAnimationFrame(loop);

      if (ts - last < speed) return;
      last = ts;

      draw();
    }

    window.addEventListener("resize", init);
    init();
    loop(0);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", init);
    };
  }, [color, speed]);

  return (
    <>
      <canvas ref={canvasRef} />

      <div className="controls">
        <button onClick={() => setColor("#00ff41")}>Grønn</button>
        <button onClick={() => setColor("#378ADD")}>Blå</button>
        <button onClick={() => setColor("#D4537E")}>Rosa</button>
        <button onClick={() => setColor("#FFD700")}>Gul</button>
        <button onClick={() => setColor("#FFFFFF")}>Hvit</button>
        <button onClick={() => setColor("#FF4500")}>Rød</button>
        <button onClick={() => setColor("#e2ac24")}>orange</button>

        <label>Hastighet</label>
        <input
          type="range"
          min="1"
          max="10"
          defaultValue="5"
          onChange={(e) => setSpeed(e.target.value * 8)}
        />
      </div>
    </>
  );
}