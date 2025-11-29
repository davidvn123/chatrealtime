// src/hooks/useRealtimeMessages.ts
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export function useRealtimeMessages(currentUserId: string, selectedUserId: string) {
  const [messages, setMessages] = useState<any[]>([]);

  useEffect(() => {
    // Lấy tin nhắn cũ
    const loadHistory = async () => {
      const { data } = await supabase
        .from("messages")
        .select("*")
        .or(
          `and(sender_id.eq.${currentUserId},receiver_id.eq.${selectedUserId}),` +
          `and(sender_id.eq.${selectedUserId},receiver_id.eq.${currentUserId})`
        )
        .order("created_at", { ascending: true });

      setMessages(data || []);
    };

    loadHistory();

    // Realtime
    const channel = supabase
      .channel(`chat:${[currentUserId, selectedUserId].sort().join("-")}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `sender_id=in.(${currentUserId},${selectedUserId})`,
        },
        (payload) => {
          setMessages((prev) => [...prev, payload.new]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [currentUserId, selectedUserId]);

  return messages;
}