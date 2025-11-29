// src/components/animations/SunriseEffect.tsx
"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function SunriseEffect({ trigger }: { trigger: boolean }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (trigger) {
      setShow(true);
      setTimeout(() => setShow(false), 8000);
    }
  }, [trigger]);

  if (!show) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Mặt trời mọc */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-t from-orange-400 via-yellow-400 to-transparent rounded-full blur-3xl"
        initial={{ y: 500 }}
        animate={{ y: -200 }}
        transition={{ duration: 6, ease: "easeOut" }}
      />
      {/* Ánh sáng lan tỏa */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-yellow-400/30 to-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 4 }}
      />
    </motion.div>
  );
}