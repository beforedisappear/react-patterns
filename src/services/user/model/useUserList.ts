import { useEffect, useSyncExternalStore } from "react";
import { userListApi } from "../api/userList.api";

import { createStore } from "@/shared/store/createStore";

import type { User } from "@/kernel/user";

const useUserListStore = createStore<User[]>([]);

interface Args {
  shouldFetch?: boolean;
}

export const useUserList = (args?: Args) => {
  const { shouldFetch = true } = args ?? {};

  const users = useSyncExternalStore(
    useUserListStore.subscribe,
    useUserListStore.getSnapshot,
  );

  const fetchUsers = async () => {
    const fetchedUsers = await userListApi.getUsers();
    useUserListStore.setValue(fetchedUsers);
  };

  useEffect(() => {
    if (!shouldFetch || users.length > 0) return;

    fetchUsers();
  }, [shouldFetch, users.length]);

  const createUser = async (user: User) => {
    await userListApi.createUser(user);
    useUserListStore.setValue([...users, user]);
  };

  const updateUser = async (user: User) => {
    await userListApi.updateUser(user);
    useUserListStore.setValue(users.map((u) => (u.id === user.id ? user : u)));
  };

  const deleteUser = async (id: string) => {
    await userListApi.deleteUser(id);
    useUserListStore.setValue(users.filter((user) => user.id !== id));
  };

  return { users, createUser, updateUser, deleteUser, fetchUsers };
};
