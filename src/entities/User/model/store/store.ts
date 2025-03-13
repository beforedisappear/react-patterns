import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { User } from "../types/User";

type State = {
  users: User[];
  editingUser: User | null;
  searchQuery: string;
};

type Action = {
  setUsers: (users: User[]) => void;
  setEditingUser: (user: User | null) => void;
  setSearchQuery: (query: string) => void;
};

export const useUsers = create<State & Action>()(
  devtools((set) => ({
    users: [],
    editingUser: null,
    searchQuery: "",
    setUsers: (users) => set({ users }),
    setEditingUser: (editingUser) => set({ editingUser }),
    setSearchQuery: (searchQuery) => set({ searchQuery }),
  })),
);
