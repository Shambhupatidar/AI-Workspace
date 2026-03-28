import { create } from "zustand";

export type User = {
  id: string;
  name: string;
};

type PresenceState = {
  users: User[];
  setUsers: (users: User[]) => void;
};

export const usePresenceStore = create<PresenceState>((set) => ({
  users: [],
  setUsers: (users) => set({ users }),
}));