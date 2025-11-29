// src/components/chat/MessageInput.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Send, Smile, Paperclip } from "lucide-react";

export default function MessageInput({ selectedUser, currentUser }: { selectedUser: any; currentUser: any }) {
  const [message, setMessage] = useState("");

  const sendMessage = async () => {
    if (!message.trim()) return;

    const { data } = await supabase
      .from("messages")
      .insert({
        sender_id: currentUser.id,
        receiver_id: selectedUser.id,
        content: message.trim(),
      })
      .select();

    // Broadcast realtime
    supabase.channel(`chat:${currentUser.id}-${selectedUser.id}`).send({
      type: "broadcast",
      event: "new-message",
      payload: data![0],
    });

    setMessage("");
  };

  return (
    <div className="p-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-t border-gray-200 dark:border-gray-800">
      <div className="flex items-center gap-3">
        <Button size="icon" variant="ghost">
          <Paperclip className="w-6 h-6" />
        </Button>

        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder={`Nhắn tin cho ${selectedUser.full_name}...`}
          className="flex-1 px-6 py-4 rounded-full bg-gray-100 dark:bg-gray-800 focus:outline-none focus:ring-4 focus:ring-purple-400 text-lg"
        />

        <Button size="icon" variant="ghost">
          <Smile className="w-6 h-6" />
        </Button>

        <Button
          onClick={sendMessage}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-xl"
        >
          <Send className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
}