// src/components/animations/SakuraRain.tsx
"use client";

import { motion } from "framer-motion";

const sakuraCount = 40;

export default function SakuraRain() {
  return (
    <div className="fixed inset-0 pointer-events-none z-40">
      {Array.from({ length: sakuraCount }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-3xl opacity-70"
          initial={{
            x: Math.random() * window.innerWidth,
            y: -100,
            rotate: Math.random() * 360,
          }}
          animate={{
            y: window.innerHeight + 100,
            x: Math.random() * window.innerWidth,
            rotate: Math.random() * 1080,
          }}
          transition={{
            duration: Math.random() * 15 + 15,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 10,
          }}
        >
          {["", "", "", "", ""][Math.floor(Math.random() * 5)]
        </motion.div>
      ))}
    </div>
  );
}