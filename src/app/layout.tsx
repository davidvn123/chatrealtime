// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "sonner";
import { motion } from "framer-motion";
import SakuraRain from "@/components/animations/SakuraRain";
import SkyBackground from "@/components/animations/SkyBackground";
import Campfire from "@/components/animations/Campfire";
import SnowfallEffect from "@/components/animations/SnowfallEffect";
import FloatingLeaves from "@/components/animations/FloatingLeaves";
import AmbientSound from "@/components/animations/AmbientSound";
import ClassTitleReveal from "@/components/animations/ClassTitleReveal";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "ClassChat Forever 2026",
  description: "Lớp mình mãi đỉnh – Nơi thanh xuân không bao giờ phai",
  keywords: "12a1, kỷ niệm học trò, chat lớp, thanh xuân 2026, lớp mình đỉnh nhất",
  authors: [{ name: "Thằng dev thần thánh của lớp" }],
  creator: "Lớp 12A1 – Thế hệ vàng son",
  manifest: "/manifest.json",
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
  openGraph: {
    title: "ClassChat Forever 2026",
    description: "Nơi cả lớp mình lưu giữ thanh xuân",
    type: "website",
    locale: "vi_VN",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f0e7ff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f001a" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="emotion-insertion-point" content="" />
      </head>

      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased min-h-screen overflow-x-hidden bg-black`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {/* ÂM THANH NỀN NHẸ NHÀNG */}
          <AmbientSound />

          {/* BẦU TRỜI ĐỔI MÀU THEO GIỜ THỰC */}
          <SkyBackground />

          {/* MƯA HOA ANH ĐÀO + LÁ BAY + TUYẾT RƠI */}
          <SakuraRain />
          <FloatingLeaves />
          <SnowfallEffect />

          {/* LỬA TRẠI THẬT CÓ KHÓI BAY */}
          <Campfire />

          {/* TÊN LỚP HIỆN LÊN NHƯ PHIM MARVEL */}
          <ClassTitleReveal />

          {/* BACKGROUND SIÊU PHẨM */}
          <div className="fixed inset-0 -z-20 pointer-events-none">
            {/* Particle 3D nhẹ */}
            <div className="absolute inset-0 opacity-30">
              {[...Array(100)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-white rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -30, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: Math.random() * 5 + 5,
                    repeat: Infinity,
                    delay: Math.random() * 5,
                  }}
                />
              ))}
            </div>

            {/* Blob ma thuật + hiệu ứng parallax */}
            <motion.div
              className="absolute top-0 left-0 w-[1200px] h-[1200px] bg-purple-600/30 rounded-full blur-3xl"
              animate={{ x: [-200, 200, -200], y: [-200, 200, -200] }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute bottom-0 right-0 w-[1000px] h-[1000px] bg-pink-600/30 rounded-full blur-3xl"
              animate={{ x: [200, -200, 200], y: [200, -200, 200] }}
              transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
            />
          </div>

          {/* NỘI DUNG CHÍNH */}
          <main className="relative z-10 min-h-screen">
            {children}
          </main>

          {/* TOASTER SIÊU ĐẸP */}
          <Toaster
            position="top-center"
            richColors
            closeButton
            toastOptions={{
              style: {
                background: "rgba(0, 0, 0, 0.7)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                color: "white",
                fontWeight: "600",
              },
            }}
          />

          {/* NÚT TẮT/MỞ HIỆU ỨNG (khi quá lag) */}
          <motion.div
            className="fixed top-4 right-4 z-50 bg-black/50 backdrop-blur-xl rounded-full p-3 border border-white/20"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <span className="text-white text-xs">Hiệu ứng: ON</span>
          </motion.div>
        </ThemeProvider>

        {/* CSS TOÀN CỤC */}
        <style jsx global>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          .floating { animation: float 6s ease-in-out infinite; }
          
          @keyframes glow {
            0%, 100% { text-shadow: 0 0 20px #a855f7; }
            50% { text-shadow: 0 0 40px #ec4899, 0 0 60px #a855f7; }
          }
          .glow-text { animation: glow 4s ease-in-out infinite; }
        `}</style>
      </body>
    </html>
  );
}