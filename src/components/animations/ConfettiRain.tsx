// src/components/animations/ConfettiRain.tsx
"use client";

import Confetti from "react-confetti";
import { useState, useEffect } from "react";

export default function ConfettiRain({ trigger }: { trigger: boolean }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (trigger) {
      setShow(true);
      const timer = setTimeout(() => setShow(false), 6000);
      return () => clearTimeout(timer);
    }
  }, [trigger]);

  if (!show) return null;

  return (
    <Confetti
      width={window.innerWidth}
      height={window.innerHeight}
      recycle={false}
      numberOfPieces={500}
      gravity={0.15}
      colors={["#a855f7", "#ec4899", "#3b82f6", "#10b981", "#f59e0b"]}
      confettiSource={{ x: window.innerWidth / 2, y: 0, w: 10, h: 10 }}
      tweenDuration={8000}
      drawShape={(ctx) => {
        // Vẽ trái tim
        ctx.beginPath();
        const size = Math.random() * 15 + 10;
        ctx.moveTo(0, size / 4);
        ctx.bezierCurveTo(-size / 2, -size / 2, -size, -size / 6, -size / 2, size / 3);
        ctx.bezierCurveTo(0, size, size / 2, size / 3, 0, size / 4);
        ctx.fillStyle = ["#ff006e", "#8338ec", "#3a86ff"][Math.floor(Math.random() * 3)];
        ctx.fill();
      }}
    />
  );
}