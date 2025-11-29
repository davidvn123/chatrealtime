// src/app/dashboard/page.tsx
import ChatLayout from "@/components/chat/ChatLayout";
import { redirect } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { getCurrentUser } from "@/lib/supabase";

export const revalidate = 0;

export default async function Dashboard() {
  const user = await getCurrentUser();
  if (!user) redirect("/");

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 dark:from-gray-950 dark:via-purple-950 dark:to-black">
      <ChatLayout user={user} />
    </div>
  );
}