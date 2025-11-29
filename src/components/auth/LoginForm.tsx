// src/components/auth/LoginForm.tsx
"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Loader2, Mail, Lock, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import ConfettiRain from "@/components/animations/ConfettiRain";
import SunriseEffect from "@/components/animations/SunriseEffect";
import MatrixRain from "@/components/animations/MatrixRain";
import SakuraRain from "@/components/animations/SakuraRain";
import { Howl } from "howler";

// Âm thanh đỉnh cao
const loginSuccess = new Howl({ src: ["/sounds/success-chime.mp3"], volume: 0.7 });
const loginError = new Howl({ src: ["/sounds/matrix-error.mp3"], volume: 0.8 });
const keyPress = new Howl({ src: ["/sounds/keypress.mp3"], volume: 0.3 });

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showSunrise, setShowSunrise] = useState(false);
  const [showMatrix, setShowMatrix] = useState(false);
  const [inputGlow, setInputGlow] = useState<"email" | "password" | null>(null);

  // Phát âm thanh khi gõ
  const handleKeyPress = () => {
    keyPress.play();
  };

  // Yêu cầu quyền thông báo
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      // SAI MẬT KHẨU → MATRIX + ÂM THANH GLITCH
      loginError.play();
      setShowMatrix(true);
      toast.error("Sai mật khẩu rồi bạn ơi! Thử lại đi nào ❤️", {
        duration: 5000,
        icon: "Matrix đang chạy...",
      });
      setTimeout(() => setShowMatrix(false), 5000);
    } else {
      // THÀNH CÔNG → PHÁO HOA + MẶT TRỜI MỌC + ÂM THANH CHIME
      loginSuccess.play();
      setShowConfetti(true);
      setShowSunrise(true);

      toast.success("Chào mừng về lớp mình! ❤️", {
        duration: 6000,
        icon: "Đang bay vào thanh xuân...",
      });

      // Push notification
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification("ClassChat 2026", {
          body: "Đăng nhập thành công! Cả lớp đang chờ mày đấy ❤️",
          icon: "/icon-192.png",
          badge: "/badge.png",
          vibrate: [300, 100, 300],
        });
      }

      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 3000);
    }

    setLoading(false);
  };

  const loginWithGoogle = () => {
    supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${location.origin}/dashboard` },
    });
  };

  return (
    <>
      {/* Mưa hoa anh đào nhẹ nhàng khi mở form */}
      <SakuraRain />

      {/* Confetti + Mặt trời mọc khi đăng nhập thành công */}
      <ConfettiRain trigger={showConfetti} />
      <SunriseEffect trigger={showSunrise} />

      {/* Matrix khi sai mật khẩu */}
      {showMatrix && <MatrixRain />}

      <motion.form
        onSubmit={handleLogin}
        className="space-y-8 relative z-10"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, type: "spring", stiffness: 100 }}
      >
        {/* Tiêu đề lấp lánh */}
        <motion.div
          className="text-center mb-10"
          animate={{ 
            textShadow: ["0 0 20px #a855f7", "0 0 40px #ec4899", "0 0 20px #a855f7"],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <h2 className="text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">
            Chào mừng về lớp mình
          </h2>
          <p className="text-xl mt-4 text-gray-600 dark:text-gray-300 flex items-center justify-center gap-2">
            <Sparkles className="w-6 h-6 text-yellow-500" />
            Nơi thanh xuân không bao giờ phai
            <Sparkles className="w-6 h-6 text-yellow-500" />
          </p>
        </motion.div>

        {/* Email */}
        <div>
          <Label htmlFor="email" className="text-lg flex items-center gap-2">
            <Mail className="w-5 h-5" /> Email lớp mình
          </Label>
          <motion.div
            className="relative mt-3"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Mail className="absolute left-5 top-5 h-6 w-6 text-purple-500" />
            <Input
              id="email"
              type="email"
              placeholder="12a7@lopminh.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setInputGlow("email")}
              onBlur={() => setInputGlow(null)}
              onKeyPress={handleKeyPress}
              className={`pl-14 h-16 text-lg rounded-3xl border-4 transition-all duration-500
                ${inputGlow === "email" 
                  ? "border-purple-500 shadow-2xl shadow-purple-500/50 glow-purple" 
                  : "border-purple-200"
                } bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl`}
              required
            />
          </motion.div>
        </div>

        {/* Mật khẩu */}
        <div>
          <Label htmlFor="password" className="text-lg flex items-center gap-2">
            <Lock className="w-5 h-5" /> Mật khẩu (đừng quên nha)
          </Label>
          <motion.div
            className="relative mt-3"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Lock className="absolute left-5 top-5 h-6 w-6 text-pink-500" />
            <Input
              id="password"
              type="password"
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setInputGlow("password")}
              onBlur={() => setInputGlow(null)}
              onKeyPress={handleKeyPress}
              className={`pl-14 h-16 text-lg rounded-3xl border-4 transition-all duration-500
                ${inputGlow === "password" 
                  ? "border-pink-500 shadow-2xl shadow-pink-500/50 glow-pink" 
                  : "border-pink-200"
                } bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl`}
              required
            />
          </motion.div>
        </div>

        {/* Nút đăng nhập SIÊU PHẨM */}
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            type="submit"
            disabled={loading}
            className="w-full h-20 text-2xl font-bold relative overflow-hidden
              bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600
              hover:from-purple-700 hover:via-pink-700 hover:to-indigo-700
              shadow-2xl glow-purple transform hover:shadow-3xl"
          >
            {loading ? (
              <>
                <Loader2 className="mr-4 h-8 w-8 animate-spin" />
                Đang mở cổng thanh xuân...
              </>
            ) : (
              <>
                <Sparkles className="mr-3 h-8 w-8" />
                Vào lớp ngay! ❤️
                <Sparkles className="ml-3 h-8 w-8" />
              </>
            )}
            <motion.div
              className="absolute inset-0 bg-white/20"
              animate={{ x: [-100, 100] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </Button>
        </motion.div>

        {/* Hoặc */}
        <div className="relative my-10">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-gray-300 dark:border-gray-700" />
          </div>
          <div className="relative flex justify-center text-lg">
            <span className="bg-white dark:bg-gray-900 px-6 text-gray-500 font-medium">
              Hoặc tiếp tục bằng
            </span>
          </div>
        </div>

        {/* Google Login */}
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
          <Button
            type="button"
            variant="outline"
            onClick={loginWithGoogle}
            className="w-full h-16 text-xl font-bold border-4 border-gray-300 hover:border-purple-500 hover:bg-purple-50/50 dark:hover:bg-gray-800 transition-all backdrop-blur-xl"
          >
            <svg className="w-9 h-9 mr-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 4.98c1.61 0 3.06.57 4.21 1.5l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Google (nhanh như chớp)
          </Button>
        </motion.div>

        {/* Footer dễ thương */}
        <motion.p
          className="text-center text-gray-500 dark:text-gray-400 mt-10 text-lg"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          Lớp mình mãi đỉnh • 2026
        </motion.p>
      </motion.form>
    </>
  );
}