import { useEffect, useState } from "react";
import { User } from "../model/types";
import { userListApi } from "../api/userList.api";

export const useUserList = () => {
  const [users, setUsers] = useState<User[]>([]);

  const fetchUsers = async () => {
    const fetchedUsers = await userListApi.getUsers();
    setUsers(fetchedUsers);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const createUser = async (user: User) => {
    await userListApi.createUser(user);
    setUsers([...users, user]);
  };

  const updateUser = async (user: User) => {
    await userListApi.updateUser(user);
    setUsers(users.map((u) => (u.id === user.id ? user : u)));
  };

  const deleteUser = async (id: string) => {
    await userListApi.deleteUser(id);
    setUsers(users.filter((user) => user.id !== id));
  };

  return { users, createUser, updateUser, deleteUser, fetchUsers };
};
