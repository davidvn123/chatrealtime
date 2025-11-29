// src/components/chat/OnlineUsers.tsx
"use client";

import { Avatar } from "@/components/ui/Avatar";

export default function OnlineUsers({ users }: { users: any[] }) {
  if (users.length === 0) return null;

  return (
    <div className="avatar-stack">
      {users.slice(0, 8).map((user: any, index: number) => (
        <div
          key={user.user_id}
          className="relative cursor-pointer group"
          style={{ zIndex: users.length - index }}
        >
          <Avatar
            src={user.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.user_id}`}
            name={user.full_name || "Bạn lớp mình"}
            size="md"
          />
          <div className="online-dot" />

          {/* Tooltip khi hover */}
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap">
            <div className="bg-black/90 text-white text-sm px-3 py-2 rounded-lg">
              {user.full_name || "Đang online"}
            </div>
            <div className="w-3 h-3 bg-black/90 rotate-45 absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1.5" />
          </div>
        </div>
      ))}

      {users.length > 8 && (
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold text-lg ring-4 ring-white shadow-xl">
          +{users.length - 8}
        </div>
      )}
    </div>
  );
}