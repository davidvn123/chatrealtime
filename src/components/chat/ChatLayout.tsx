// src/components/chat/ChatLayout.tsx
"use client";

import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import ChatHeader from "./ChatHeader";
import OnlineUsers from "./OnlineUsers";
import { supabase } from "@/lib/supabase";

export default function ChatLayout({ user }: { user: any }) {
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [onlineUsers, setOnlineUsers] = useState<any[]>([]);

  useEffect(() => {
    const channel = supabase.channel("online-users");
    channel
      .on("presence", { event: "sync" }, () => {
        const state = channel.presenceState();
        const users = Object.values(state).flat();
        setOnlineUsers(users as any[]);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="flex h-screen">
      {/* Sidebar - Danh sách bạn bè */}
      <Sidebar
        currentUser={user}
        onSelectUser={setSelectedUser}
        selectedUserId={selectedUser?.id}
      />

      {/* Khu vực chat chính */}
      <div className="flex-1 flex flex-col relative">
        {selectedUser ? (
          <>
            <ChatHeader user={selectedUser} currentUser={user} />
            <MessageList selectedUser={selectedUser} currentUser={user} />
            <MessageInput selectedUser={selectedUser} currentUser={user} />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">{""}</div>
              <h2 className="text-3xl font-bold text-gray-600 dark:text-gray-400">
                Chọn một người bạn để bắt đầu chat nào! ❤️
              </h2>
              <p className="text-gray-500 mt-2">
                Lớp mình đang có <span className="font-bold text-purple-600">{onlineUsers.length}</span> người online
              </p>
            </div>
          </div>
        )}

        {/* Avatar online xếp chồng góc trên phải */}
        <div className="fixed top-4 right-4 z-50">
          <OnlineUsers users={onlineUsers} />
        </div>
      </div>
    </div>
  );
}