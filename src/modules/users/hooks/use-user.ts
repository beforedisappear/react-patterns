import { useEffect, useSyncExternalStore } from "react";
import { API_BASE_URL } from "@/shared/utils/constants";

export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

const userStore = {
  values: [] as User[],
  getSnapshot() {
    return userStore.values;
  },

  listeners: [] as (() => void)[],
  subscribe(callback: () => void): () => void {
    userStore.listeners.push(callback);
    return () => {
      userStore.listeners = userStore.listeners.filter(
        (listener) => listener !== callback,
      );
    };
  },

  setUsers(users: User[]) {
    userStore.values = users;
    userStore.listeners.forEach((listener) => listener());
  },
};

export function useUser({
  searchQuery,
  shouldFetch = true,
}: {
  searchQuery: string;
  shouldFetch?: boolean;
}) {
  const users = useSyncExternalStore(
    userStore.subscribe,
    userStore.getSnapshot,
  );

  useEffect(() => {
    if (!shouldFetch || users.length > 0) return;
    fetchUsers();
  }, [shouldFetch, users.length]);

  const fetchUsers = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/users`);
      const data = await response.json();
      userStore.setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const createUser = async (name: string, email: string, role: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, role }),
      });
      const newUser = await response.json();
      userStore.setUsers([...users, newUser]);
    } catch (error) {
      console.error("Error creating user:", error);
    }
  };

  const updateUser = async (
    id: string,
    name: string,
    email: string,
    role: string,
  ) => {
    try {
      const response = await fetch(`${API_BASE_URL}/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, role }),
      });
      const updatedUser = await response.json();
      userStore.setUsers(
        users.map((user) => (user.id === id ? updatedUser : user)),
      );
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  const deleteUser = async (id: string) => {
    try {
      await fetch(`${API_BASE_URL}/users/${id}`, { method: "DELETE" });
      userStore.setUsers(users.filter((user) => user.id !== id));
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.role.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return {
    filteredUsers,
    createUser,
    updateUser,
    deleteUser,
  };
}
