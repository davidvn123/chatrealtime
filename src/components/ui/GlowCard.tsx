// src/components/ui/GlowCard.tsx
import { cn } from "@/lib/utils";

export function GlowCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn(
      "relative overflow-hidden rounded-3xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-2xl",
      "border border-white/20 shadow-2xl glow-purple",
      className
    )}>
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-pink-600/10 to-indigo-600/10" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}