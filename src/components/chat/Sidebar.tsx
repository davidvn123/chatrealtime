// Thêm vào Sidebar.tsx – phần render user
<motion.div
  layout
  initial={{ opacity: 0, x: -100 }}
  animate={{ opacity: 1, x: 0 }}
  exit={{ opacity: 0, x: 100 }}
  transition={{ type: "spring", stiffness: 300, damping: 30 }}
  className={`flex items-center gap-3 p-4 hover:bg-purple-50 dark:hover:bg-gray-800 cursor-pointer transition-all rounded-2xl mx-3 my-1 ${
    selectedUserId === user.id ? "bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/50" : ""
  }`}
  onClick={() => onSelectUser(user)}
>
  <div className="relative">
    <Avatar src={user.avatar_url} name={user.full_name} size="lg" />
    <motion.div
      animate={{ scale: [1, 1.4, 1] }}
      transition={{ duration: 1.5, repeat: Infinity }}
      className="online-dot"
    />
    {/* Hiệu ứng lấp lánh khi online */}
    <motion.div
      className="absolute inset-0 rounded-full bg-white/50"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 2, opacity: [0, 1, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
    />
  </div>
  <div>
    <h3 className="font-bold text-lg">{user.full_name}</h3>
    <p className="text-sm text-green-600 flex items-center gap-1">
      <motion.span
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >●</motion.span> Online
    </p>
  </div>
</motion.div>