import { type ChangeEvent, type Dispatch, type SetStateAction } from "react";

import { useUserEdit } from "../../hooks/use-user-edit";

import type { User } from "@/interfaces/user-modal-events";

export function useAddUserForm({
  setIsCreateUserModalOpen,
  userEdit: {
    email,
    name,
    role,
    setEditingUser,
    setEmail,
    setName,
    setRole,
  },
}: {
  setIsCreateUserModalOpen: Dispatch<SetStateAction<boolean>>;
  userEdit: ReturnType<typeof useUserEdit>;
}) {
  const onSubmitUser = (
    createUser: ({ email, name, role }: Omit<User, "id">) => Promise<void>,
  ) => {
    createUser({ email, name, role });

    setIsCreateUserModalOpen(false);
    setEditingUser(null);

    setEmail("");
    setName("");
    setRole("");
  };

  const changeUserName = (e: ChangeEvent<HTMLInputElement>) =>
    setName(e.target.value);

  const changeUserEmail = (e: ChangeEvent<HTMLInputElement>) =>
    setEmail(e.target.value);

  const changeUserRole = (e: ChangeEvent<HTMLInputElement>) =>
    setRole(e.target.value);

  return {
    onSubmitUser,
    changeUserName,
    changeUserEmail,
    changeUserRole,
  };
}
