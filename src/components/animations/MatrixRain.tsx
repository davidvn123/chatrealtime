// src/components/animations/MatrixRain.tsx
"use client";

export default function MatrixRain() {
  const columns = Math.floor(window.innerWidth / 20);

  return (
    <div className="fixed inset-0 z-50 bg-black">
      {Array.from({ length: columns }).map((_, i) => (
        <div
          key={i}
          className="absolute text-green-500 text-xs font-mono opacity-80"
          style={{
            left: `${i * 20}px`,
            animation: `matrix ${Math.random() * 5 + 5}s linear infinite`,
          }}
        >
          {Array.from({ length: 50 }).map((_, j) => (
            <div key={j}>{Math.random() > 0.975 ? "1" : "0"}</div>
          ))}
        </div>
      ))}
      <style jsx>{`
        @keyframes matrix {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </div>
  );
}