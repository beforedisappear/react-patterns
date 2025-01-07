import { useEffect, useState } from "react";
import { User, userApi } from "./index.ts";

export const useLoadUsers = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    refetchUsers();
  }, []);

  const refetchUsers = async () => {
    try {
      const response = await userApi.getUsers();
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  return {
    users,
    refetchUsers,
  };
};
