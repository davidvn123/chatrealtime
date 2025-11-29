// src/app/page.tsx
"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import LoginForm from "@/components/auth/LoginForm";
import SignupForm from "@/components/auth/SignupForm";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";

export default function HomePage() {
  const [isLogin, setIsLogin] = useState(true);
  const { user } = useAuthStore();

  useEffect(() => {
    if (user) {
      window.location.href = "/dashboard";
    }
  }, [user]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 dark:from-black dark:to-purple-950 overflow-hidden relative">
      {/* Blob background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-blob" />
        <div className="absolute top-40 right-0 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-0 left-40 w-80 h-80 bg-indigo-500/30 rounded-full blur-3xl animate-blob animation-delay-4000" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, type: "spring" }}
        className="relative z-10 w-full max-w-2xl px-8"
      >
        <div className="text-center mb-12">
          <h1 className="text-8xl md:text-9xl font-extrabold bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">
            ClassChat
          </h1>
          <p className="text-3xl font-bold mt-4 text-gray-800 dark:text-white">
            Lớp mình mãi đỉnh • 2026
          </p>
        </div>

        <div className="bg-white/90 dark:bg-gray-900/95 backdrop-blur-3xl rounded-3xl shadow-3xl overflow-hidden border border-white/30 glow-purple p-10">
          <div className="flex justify-center gap-6 mb-10">
            <Button
              size="lg"
              variant={isLogin ? "default" : "ghost"}
              onClick={() => setIsLogin(true)}
              className="text-xl px-12 py-7 rounded-2xl"
            >
              Đăng nhập
            </Button>
            <Button
              size="lg"
              variant={!isLogin ? "default" : "ghost"}
              onClick={() => setIsLogin(false)}
              className="text-xl px-12 py-7 rounded-2xl"
            >
              Đăng ký
            </Button>
          </div>

          {isLogin ? <LoginForm /> : <SignupForm />}
        </div>
      </motion.div>
    </div>
  );
}