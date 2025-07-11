import { type ChangeEvent, type Dispatch, type SetStateAction } from "react";

import { useUserEdit } from "../../hooks/use-user-edit";

import type { User } from "@/interfaces/user-modal-events";

export function useEditUserForm({
  setIsEditUserModalOpen,
  userEdit: {
    editingUser,
    setEditingUser,
    setRole,
    setEmail,
    setName,
    email,
    name,
    role,
  },
}: {
  setIsEditUserModalOpen: Dispatch<SetStateAction<boolean>>;
  userEdit: ReturnType<typeof useUserEdit>;
}) {
  const onSubmitUser = (updateUser: (user: User) => Promise<void>) => {
    if (editingUser) {
      updateUser({ id: editingUser.id, email, name, role });
    }

    setIsEditUserModalOpen(false);
    setEditingUser(null);

    setName("");
    setEmail("");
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
    changeUserEmail,
    changeUserName,
    changeUserRole,
  };
}
