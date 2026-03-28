import { getSocket } from "./socketClient";
import { useWorkspaceStore } from "@/store/workspaceStore";
import { usePresenceStore } from "@/store/presenceStore";

export const initCollaboration = () => {
  const socket = getSocket();

  if (!socket) return;

  const setLayout = useWorkspaceStore.getState().setLayout;
  const setWidgets = useWorkspaceStore.getState().setWidgets;

  socket.on("dashboard-updated", (data: any) => {
    if (data.layout) setLayout(data.layout);
    if (data.widgets) setWidgets(data.widgets);
  });
};

export const emitUpdate = (data: any) => {
  const socket = getSocket();
  socket?.emit("update-dashboard", data);
};

export const initPresence = () => {
  const socket = getSocket();
  if (!socket) return;

  const setUsers = usePresenceStore.getState().setUsers;

  socket.on("presence-update", (users: any[]) => {
    setUsers(users);
  });
};