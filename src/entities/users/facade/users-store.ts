import { useEffect, useMemo } from "react";
import { getApiUsers } from "@/kernel/api";
import { User } from "../domain";
import { useUsersStore } from "../model/users-store";

export const useUsers = () => {
  return useUsersStore(({ users }) => users);
};

export const useGetUserById = () => {
  const users = useUsersStore(({ users }) => users);

  const usersMap = useMemo(() => {
    const map = new Map<string, User>();

    users.forEach((user) => {
      map.set(user.id, user);
    });

    return map;
  }, [users]);

  return {
    getUserById: (userId: string | null | undefined): User | null =>
      usersMap.get(userId ?? "") ?? null,
  };
};

export const useInitUsersStore = () => {
  const setUsers = useUsersStore(({ setUsers }) => setUsers);

  const fetchUsers = async () => {
    setUsers(await getApiUsers());
  };

  useEffect(() => {
    fetchUsers();
    /* eslint-disable-next-line react-hooks/exhaustive-deps */
  }, []);
};
