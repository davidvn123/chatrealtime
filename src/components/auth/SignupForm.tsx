// src/components/auth/SignupForm.tsx
"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Loader2, User, Mail, Lock } from "lucide-react";

export default function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error("Điền đầy đủ thông tin nha bạn yêu ❤️");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name.trim(),
          display_name: name.trim(),
          avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}&backgroundColor=ffdfbf`,
        },
      },
    });

    if (error) {
      toast.error(error.message);
    } else if (data.user && !data.user.confirmed_at) {
      toast.success("Đăng ký thành công! Check email để xác nhận nha ❤️");
    } else {
      toast.success("Chào mừng thành viên mới của lớp mình!");
      setTimeout(() => window.location.href = "/dashboard", 1500);
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSignup} className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Gia nhập lớp mình nào!
        </h3>
      </div>

      <div>
        <Label htmlFor="name" className="text-lg flex items-center gap-2">
          <User className="w-5 h-5" /> Tên thật trong lớp (hiện luôn khi chat)
        </Label>
        <div className="relative mt-2">
          <User className="absolute left-4 top-4 h-5 w-5 text-purple-500" />
          <Input
            id="name"
            type="text"
            placeholder="Nguyễn Văn A, Trần Thị Kute..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="pl-12 h-14 text-lg rounded-2xl border-2 border-purple-200 focus:border-purple-500 transition-all"
            required
          />
        </div>
      </div>

      <div>
        <Label htmlFor="email" className="text-lg flex items-center gap-2">
          <Mail className="w-5 h-5" /> Email (dùng để đăng nhập)
        </Label>
        <div className="relative mt-2">
          <Mail className="absolute left-4 top-4 h-5 w-5 text-pink-500" />
          <Input
            id="email"
            type="email"
            placeholder="12a1@lopminh.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-12 h-14 text-lg rounded-2xl border-2 border-pink-200 focus:border-pink-500 transition-all"
            required
          />
        </div>
      </div>

      <div>
        <Label htmlFor="password" className="text-lg flex items-center gap-2">
          <Lock className="w-5 h-5" /> Mật khẩu (tối thiểu 6 ký tự)
        </Label>
        <div className="relative mt-2">
          <Lock className="absolute left-4 top-4 h-5 w-5 text-indigo-500" />
          <Input
            id="password"
            type="password"
            placeholder="••••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pl-12 h-14 text-lg rounded-2xl border-2 border-indigo-200 focus:border-indigo-500 transition-all"
            required
            minLength={6}
          />
        </div>
      </div>

      <Button
        type="submit"
        className="w-full h-16 text-xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 hover:from-purple-700 hover:via-pink-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-500 shadow-2xl glow-purple"
        disabled={loading}
      >
        {loading ? (
          <>
            <Loader2 className="mr-3 h-7 w-7 animate-spin" />
            Đang tạo tài khoản lớp mình...
          </>
        ) : (
          "Tham gia lớp ngay! ❤️"
        )}
      </Button>
    </form>
  );
}