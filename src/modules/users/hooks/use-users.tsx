import { useEffect, useState, useCallback } from "react";
import { useUsersAPI } from "./users-api-context";

import type { User } from "@/interfaces/user-modal-events";

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const api = useUsersAPI();

  const fetchUsers = useCallback(async () => {
    const data = await api.fetchUsers();
    setUsers(data);
  }, [api]); // Add api as dependency since it's used inside the function

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const createUser = useCallback(
    async ({ name, email, role }: Omit<User, "id">) => {
      const newUser = await api.createUser({ name, email, role });
      setUsers([...users, newUser]);
    },
    [api, users],
  );

  const updateUser = useCallback(
    async ({ name, email, role, id }: User) => {
      const updatedUser = await api.updateUser({
        name,
        email,
        role,
        id,
      });
      setUsers(users.map((user) => (user.id === id ? updatedUser : user)));
    },
    [api, users],
  ); // Add api as dependency

  const deleteUser = async (id: string) => {
    await api.deleteUser(id);
    setUsers(users.filter((user) => user.id !== id));
  };

  return { users, setUsers, fetchUsers, createUser, updateUser, deleteUser };
}
