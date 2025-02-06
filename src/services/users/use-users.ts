import { useEffect, useSyncExternalStore } from "react";
import { DefaultUser, User } from "@/kernel/types";
import { useUsersApi } from "./users-api-context";
import { createGlobalStore } from "@/shared/store/global-store";

const usersStore = createGlobalStore<User[]>([]);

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
    usersStore.set(users);
  };

  const createUser = async (user: DefaultUser) => {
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
