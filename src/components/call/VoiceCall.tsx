// src/components/call/VoiceCall.tsx
"use client";

import { useState, useEffect } from "react";
import { LiveKitRoom, AudioConference } from "livekit-react";
import { Button } from "@/components/ui/Button";
import { Mic, MicOff, PhoneOff } from "lucide-react";

export default function VoiceCall({ recipient, currentUser, onEnd }: any) {
  const [micOn, setMicOn] = useState(true);
  const roomName = `voice-${currentUser.id}-${recipient.id}`;
  const token = createLivekitToken(roomName, currentUser.user_metadata?.full_name || "Bạn lớp mình");

  return (
    <div className="h-full bg-gradient-to-b from-purple-900 via-black to-pink-900 flex flex-col items-center justify-center text-white relative overflow-hidden">
      {/* Sóng âm động */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-96 h-96 rounded-full border-8 border-purple-500/30 animate-ping absolute" />
        <div className="w-80 h-80 rounded-full border-8 border-pink-500/30 animate-ping animation-delay-1000 absolute" />
        <div className="w-64 h-64 rounded-full border-8 border-white/20 animate-ping animation-delay-2000 absolute" />
      </div>

      <div className="z-10 text-center">
        <div className="w-48 h-48 mx-auto mb-8 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 p-2 shadow-2xl">
          <div className="w-full h-full rounded-full bg-black/50 backdrop-blur flex items-center justify-center text-6xl font-bold">
            {recipient.full_name.charAt(0)}
          </div>
        </div>

        <h2 className="text-5xl font-bold mb-4">{recipient.full_name}</h2>
        <p className="text-2xl opacity-80 mb-12">Đang gọi thoại...</p>

        <LiveKitRoom serverUrl={process.env.LIVEKIT_URL} token={token} connect={true} audio={micOn} video={false}>
          <AudioConference />
        </LiveKitRoom>

        <div className="flex gap-8 mt-20">
          <Button
            size="icon"
            className="w-20 h-20 rounded-full"
            variant={micOn ? "default" : "destructive"}
            onClick={() => setMicOn(!micOn)}
          >
            {micOn ? <Mic className="w-10 h-10" /> : <MicOff className="w-10 h-10" />}
          </Button>

          <Button
            size="icon"
            className="w-24 h-24 rounded-full bg-red-600 hover:bg-red-700 shadow-2xl"
            onClick={onEnd}
          >
            <PhoneOff className="w-12 h-12" />
          </Button>
        </div>
      </div>

      <style jsx>{`
        @keyframes ping {
          0% { transform: scale(0.8); opacity: 0.8; }
          100% { transform: scale(2); opacity: 0; }
        }
        .animate-ping {
          animation: ping 3s infinite;
        }
        .animation-delay-1000 { animation-delay: 1s; }
        .animation-delay-2000 { animation-delay: 2s; }
      `}</style>
    </div>
  );
}