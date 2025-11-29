// CẬP NHẬT LẠI FILE MessageList.tsx (thay thế phần cũ)
"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import ConfettiRain from "@/components/animations/ConfettiRain";
import HeartRain from "@/components/animations/HeartRain";
import TypingIndicator from "@/components/ui/TypingIndicator";

export default function MessageList({ selectedUser, currentUser }: { selectedUser: any; currentUser: any }) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showHearts, setShowHearts] = useState(false);

  useEffect(() => {
    // ... phần fetch tin nhắn cũ như cũ ...

    const channel = supabase.channel(`chat:${currentUser.id}-${selectedUser.id}`);
    channel
      .on("broadcast", { event: "new-message" }, ({ payload }) => {
        setMessages(prev => {
          const isNew = !prev.some(m => m.id === payload.id);
          if (isNew) {
            // BÙM! Pháo hoa + mưa tim khi có tin nhắn mới
            setShowConfetti(true);
            if (payload.content.includes("❤️") || payload.content.includes("yêu")) {
              setShowHearts(true);
              setTimeout(() => setShowHearts(false), 5000);
            }
          }
          return [...prev, payload];
        });
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [selectedUser]);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  return (
    <>
      <ConfettiRain trigger={showConfetti} />
      {showHearts && <HeartRain />}

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((msg, index) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 50, scale: 0.3 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.6,
              delay: index * 0.05,
              type: "spring",
              stiffness: 200,
              damping: 20
            }}
            className={`flex items-end gap-3 ${msg.sender_id === currentUser.id ? "flex-row-reverse" : ""}`}
          >
            {/* Avatar lắc lư khi tin nhắn mới */}
            <motion.div
              animate={index === messages.length - 1 ? { rotate: [-10, 10, -10, 0] } : {}}
              transition={{ duration: 0.5 }}
            >
              <Avatar src={msg.sender_id === currentUser.id ? currentUser.user_metadata.avatar_url : selectedUser.avatar_url} />
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className={`chat-bubble ${msg.sender_id === currentUser.id ? "chat-bubble-me" : "chat-bubble-other"}`}
            >
              {msg.content}
            </motion.div>
          </motion.div>
        ))}

        <TypingIndicator name="Ai đó" />
        <div ref={messagesEndRef} />
      </div>
    </>
  );
}