// src/components/call/ScreenShare.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Monitor, MonitorOff } from "lucide-react";

export default function ScreenShare({ room }: { room: any }) {
  const [sharing, setSharing] = useState(false);

  const toggleScreenShare = async () => {
    if (!room) return;

    if (sharing) {
      await room.localParticipant.setScreenShareEnabled(false);
      setSharing(false);
    } else {
      await room.localParticipant.setScreenShareEnabled(true);
      setSharing(true);
    }
  };

  return (
    <Button
      size="icon"
      variant={sharing ? "default" : "ghost"}
      className="w-14 h-14 rounded-full"
      onClick={toggleScreenShare}
    >
      {sharing ? (
        <Monitor className="w-7 h-7 text-green-500" />
      ) : (
        <MonitorOff className="w-7 h-7" />
      )}
      {sharing && <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full animate-pulse" />}
    </Button>
  );
}