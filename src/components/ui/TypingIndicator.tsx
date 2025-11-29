// src/components/ui/TypingIndicator.tsx
export default function TypingIndicator({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-3 px-6">
      <div className="chat-bubble chat-bubble-other py-4">
        <div className="typing-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
      <p className="text-sm text-gray-500 italic">{name} đang soạn tin...</p>
    </div>
  );
}