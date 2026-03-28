"use client";

import { usePresenceStore } from "@/store/presenceStore";
import { getSocket } from "@/collaboration/socketClient";

export default function UserList() {
  const users = usePresenceStore((s) => s.users);
  const socket = getSocket();

  const currentId = socket?.id;

  const filteredUsers = users.filter((u) => u?.id && u.id !== currentId);

  return (
    <div className="flex items-center gap-2">
      {filteredUsers.map((user, index) => (
        <div
          key={user.id || index} // fallback (important)
          className="px-2 py-1 bg-green-600 text-xs rounded-md"
        >
          {user.name}
        </div>
      ))}
    </div>
  );
}