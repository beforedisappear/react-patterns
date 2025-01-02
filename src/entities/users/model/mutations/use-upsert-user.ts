import { postApiUser, putApiUser } from "@/kernel/api";
import { useUsersStore } from "../users-store";

export const useUpsertUser = () => {
  const addStoreUser = useUsersStore(({ addUser }) => addUser);
  const updateStoreUser = useUsersStore(({ updateUser }) => updateUser);

  const createUser = async (createUserDto: {
    name: string;
    email: string;
    role: string;
  }) => {
    const createdUser = await postApiUser(createUserDto);
    addStoreUser(createdUser);
  };

  const updateUser = async (updateUserDto: {
    id: string;
    name: string;
    email: string;
    role: string;
  }) => {
    const updatedUser = await putApiUser(updateUserDto.id, updateUserDto);
    updateStoreUser(updatedUser);
  };

  return {
    createUser,
    updateUser,
  };
};
