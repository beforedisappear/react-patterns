import { useEffect, useSyncExternalStore } from "react";
import { CreatingUser, User } from "../types";
import { useUsersApi } from "../components/users-api-context";

const usersStore = {
  value: [] as User[],
  listeners: [] as (() => void)[],

  getSnapshot: () => usersStore.value,

  subscribe: (callback: () => void): (() => void) => {
    usersStore.listeners.push(callback);
    return () => {
      usersStore.listeners = usersStore.listeners.filter(
        (listener) => listener !== callback,
      );
    };
  },

  setUsers: (users: User[]) => {
    usersStore.value = users;
    usersStore.listeners.forEach((listener) => listener());
  },
};

export const useUsers = ({ shouldFetch = true } = {}) => {
  const api = useUsersApi();
  const users = useSyncExternalStore(
    usersStore.subscribe,
    usersStore.getSnapshot,
  );

  useEffect(() => {
    if (!shouldFetch) return;
    fetchUsers();
  }, [shouldFetch]);

  const fetchUsers = async () => {
    const users = await api.fetchUsers();
    usersStore.setUsers(users);
  };

  const createUser = async (user: CreatingUser) => {
    const newUser = {
      ...user,
      id: crypto.randomUUID(),
    };
    await api.createUser(newUser);
    fetchUsers();
  };

  const deleteUser = async (id: string) => {
    await api.deleteUser(id);
    fetchUsers();
  };

  const updateUser = async (user: User) => {
    await api.updateUser(user);
    fetchUsers();
  };

  return {
    users,
    fetchUsers,
    createUser,
    deleteUser,
    updateUser,
  };
};
