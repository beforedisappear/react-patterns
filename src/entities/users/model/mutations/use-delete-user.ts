import { deleteApiUser } from "@/kernel/api";
import { useUsersStore } from "../users-store";

export const useDeleteUser = () => {
  const removeUser = useUsersStore(({ removeUser }) => removeUser);

  const deleteUser = async (userId: string) => {
    await deleteApiUser(userId);
    removeUser(userId);
  };

  return { deleteUser };
};
