import { useState } from "react";
import type { User } from "@/kernel/user";

export const useUserModal = () => {
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const onCloseAddUserModal = () => {
    setIsUserModalOpen(false);
  };

  const onCloseEditUserModal = () => {
    setIsUserModalOpen(false);
    setEditingUser(null);
  };

  const onOpenAddUserModal = () => {
    setIsUserModalOpen(true);
  };

  const onOpenEditUserModal = (user: User) => {
    setIsUserModalOpen(true);
    setEditingUser(user);
  };

  return {
    isUserModalOpen,
    editingUser,
    onCloseAddUserModal,
    onCloseEditUserModal,
    onOpenAddUserModal,
    onOpenEditUserModal,
  };
};
