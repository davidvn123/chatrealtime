// src/components/call/CallModal.tsx
"use client";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import VideoCall from "./VideoCall";
import VoiceCall from "./VoiceCall";

export default function CallModal({ isOpen, onClose, recipient, currentUser, type }: any) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl h-screen p-0 overflow-hidden bg-black rounded-none">
        {type === "video" ? (
          <VideoCall
            recipient={recipient}
            currentUser={currentUser}
            onEnd={onClose}
          />
        ) : (
          <VoiceCall
            recipient={recipient}
            currentUser={currentUser}
            onEnd={onClose}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}