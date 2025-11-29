// src/components/chat/ChatHeader.tsx
"use client";

import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/button";
import { Phone, Video, MoreVertical } from "lucide-react";
import CallModal from "../call/CallModal";
import { useState } from "react";

export default function ChatHeader({ user, currentUser }: { user: any; currentUser: any }) {
  const [callModalOpen, setCallModalOpen] = useState(false);
  const [callType, setCallType] = useState<"video" | "voice">("video");

  const startCall = (type: "video" | "voice") => {
    setCallType(type);
    setCallModalOpen(true);
  };

  return (
    <>
      <div className="h-20 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6 shadow-lg">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Avatar src={user.avatar_url} name={user.full_name} size="lg" />
            <div className="online-dot" />
          </div>
          <div>
            <h2 className="text-xl font-bold">{user.full_name}</h2>
            <  <p className="text-sm text-green-600 flex items-center gap-1">
              ● Đang online • Gõ tin nhắn...
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            size="icon"
            variant="ghost"
            className="w-12 h-12 rounded-full hover:bg-purple-100 dark:hover:bg-gray-800 transition-all hover:scale-110"
            onClick={() => startCall("voice")}
          >
            <Phone className="w-6 h-6 text-purple-600" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="w-12 h-12 rounded-full hover:bg-pink-100 dark:hover:bg-gray-800 transition-all hover:scale-110"
            onClick={() => startCall("video")}
          >
            <Video className="w-6 h-6 text-pink-600" />
          </Button>
          <Button size="icon" variant="ghost" className="w-12 h-12 rounded-full">
            <MoreVertical className="w-6 h-6" />
          </Button>
        </div>
      </div>

      <CallModal
        isOpen={callModalOpen}
        onClose={() => setCallModalOpen(false)}
        recipient={user}
        currentUser={currentUser}
        type={callType}
      />
    </>
  );
}