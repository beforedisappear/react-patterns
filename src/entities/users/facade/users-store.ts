import { useEffect } from "react";
import { useUsersStore } from "../model/store";
import { getApiUsers } from "@/kernel/api";

export const useUsers = () => {
  return useUsersStore(({ users }) => users);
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
