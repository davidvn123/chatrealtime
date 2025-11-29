// src/components/animations/SkyBackground.tsx
"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";

export default function SkyBackground() {
  const [skyColor, setSkyColor] = useState("");

  useEffect(() => {
    const updateSky = () => {
      const hour = new Date().getHours();
      if (hour >= 5 && hour < 8) setSkyColor("from-orange-400 via-pink-400 to-purple-600"); // Bình minh
      else if (hour >= 8 && hour < 17) setSkyColor("from-blue-400 via-cyan-400 to-blue-600"); // Ban ngày
      else if (hour >= 17 && hour < 19) setSkyColor("from-orange-500 via-red-500 to-purple-800"); // Hoàng hôn
      else setSkyColor("from-indigo-900 via-purple-900 to-black"); // Đêm
    };

    updateSky();
    const interval = setInterval(updateSky, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`fixed inset-0 -z-20 transition-all duration-1000 bg-gradient-to-br ${skyColor}`} />
  );
}