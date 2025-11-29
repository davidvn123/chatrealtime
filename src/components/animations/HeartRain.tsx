// src/components/animations/HeartRain.tsx
"use client";

import { motion } from "framer-motion";

const hearts = Array.from({ length: 30 });

export default function HeartRain() {
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl"
          initial={{
            x: Math.random() * window.innerWidth,
            y: -100,
            rotate: Math.random() * 360,
          }}
          animate={{
            y: window.innerHeight + 100,
            rotate: Math.random() * 720 + 360,
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear",
          }}
        >
          {["❤️", "💜", "🩷", "💙", "🧡"][Math.floor(Math.random() * 5)]
        </motion.div>
      ))}
    </div>
  );
}