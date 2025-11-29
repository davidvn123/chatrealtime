// src/lib/notification.ts
import { Howl } from "howler";

export const playNotification = () => {
  new Howl({ src: ["/sounds/pop-notification.mp3"], volume: 0.6 }).play();
};

// Push notification (thêm vào useEffect khi có tin nhắn mới)
if ("Notification" in window && Notification.permission === "granted") {
  new Notification(`Tin nhắn từ ${senderName}`, {
    body: message,
    icon: "/icon-192.png",
    badge: "/badge.png",
    tag: "class-chat",
    vibrate: [200, 100, 200],
  });
}

// Yêu cầu quyền khi đăng nhập
useEffect(() => {
  if ("Notification" in window && Notification.permission === "default") {
    Notification.requestPermission();
  }
}, []);