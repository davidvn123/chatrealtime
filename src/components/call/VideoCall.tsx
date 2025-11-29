// src/components/call/VideoCall.tsx
"use client";

import { useEffect, useRef } from "react";
import { LiveKitRoom, VideoConference } from "livekit-react";
import "@livekit/react-components/dist/index.css";
import { createLivekitToken } from "@/lib/livekit";

export default function VideoCall({ recipient, currentUser, onEnd }: any) {
  const roomName = `class-chat-${currentUser.id}-${recipient.id}`;
  const token = createLivekitToken(roomName, currentUser.user_metadata.full_name || currentUser.email);

  return (
    <div className="h-full w-full bg-black flex flex-col">
      <div className="flex-1">
        <LiveKitRoom
          serverUrl={process.env.LIVEKIT_URL}
          token={token}
          connect={true}
          audio={true}
          video={true}
        >
          <VideoConference />
        </LiveKitRoom>
      </div>

      <div className="p-6 bg-gradient-to-t from-black/90 to-transparent text-center">
        <p className="text-white text-2xl font-bold mb-2">
          Đang gọi video với {recipient.full_name} ❤️
        </p>
        <button
          onClick={onEnd}
          className="mt-4 px-10 py-5 bg-red-600 hover:bg-red-700 rounded-full text-white font-bold text-xl shadow-2xl transform hover:scale-110 transition-all"
        >
          Kết thúc cuộc gọi
        </button>
      </div>
    </div>
  );
}