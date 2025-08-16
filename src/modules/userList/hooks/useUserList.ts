import { useEffect, useSyncExternalStore } from "react";
import { User } from "@/interfaces/user";
import { userListApi } from "../api/userList.api";

const useUserListStore = {
  value: [] as User[],
  listeners: [] as (() => void)[],
  getSnapshot: () => useUserListStore.value,
  setValue: (users: User[]) => {
    useUserListStore.value = users;
    useUserListStore.listeners.forEach((callback) => callback());
  },
  subscribe: (callback: () => void) => {
    useUserListStore.listeners.push(callback);
    return () => {
      useUserListStore.listeners = useUserListStore.listeners.filter(
        (listener) => listener !== callback,
      );
    };
  },
};

export const useUserList = () => {
  const users = useSyncExternalStore(
    useUserListStore.subscribe,
    useUserListStore.getSnapshot,
  );

  const fetchUsers = async () => {
    const fetchedUsers = await userListApi.getUsers();
    useUserListStore.setValue(fetchedUsers);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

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
