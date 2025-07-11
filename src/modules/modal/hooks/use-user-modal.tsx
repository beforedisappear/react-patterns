import { useState } from "react";

import { useUserEvent } from "@/interfaces/user-modal-events";

import { useUserEdit } from "./use-user-edit";

import type { User } from "@/interfaces/user-modal-events";

export function useUserModal() {
  const [isCreateUserModalOpen, setIsCreateUserModalOpen] = useState(false);
  const [isEditUserModalOpen, setIsEditUserModalOpen] = useState(false);
  const {
    setEditingUser,
    resetForm,
    setEmail,
    setName,
    setRole,
    email,
    name,
    role,
    editingUser,
  } = useUserEdit();

  useUserEvent("editUser", (user: User) => {
    setEditingUser(user);
    setIsEditUserModalOpen(true);
  });

  useUserEvent("addUser", () => {
    setIsCreateUserModalOpen(true);
    resetForm();
  });

  useUserEvent("closeUserModal", () => {
    setIsCreateUserModalOpen(false);
    setIsEditUserModalOpen(false);
    setEditingUser(null);
    resetForm();
  });

  return {
    isCreateUserModalOpen,
    setIsCreateUserModalOpen,
    isEditUserModalOpen,
    setIsEditUserModalOpen,
    userEdit: {
      editingUser,
      setEditingUser,
      resetForm,
      setEmail,
      setName,
      setRole,
      email,
      name,
      role,
    },
  };
}
