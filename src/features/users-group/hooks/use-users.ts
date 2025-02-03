import { useEffect, useState } from "react";
import { CreatingUser, User } from "../types";
import { useUsersApi } from "../components/users-api-context";

export const useUsers = () => {
  const api = useUsersApi();
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const users = await api.fetchUsers();
    setUsers(users);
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
