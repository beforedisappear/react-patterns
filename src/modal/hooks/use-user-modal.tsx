import { useState } from "react";

import { useUserEdit } from "./use-user-edit";
import { User } from "../../shared/types";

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

  const editUser = (user: User) => {
    setEditingUser(user);
    setIsEditUserModalOpen(true);
  };

  const addUser = () => {
    setIsCreateUserModalOpen(true);
    resetForm();
  };

  const closeUserModal = () => {
    setIsCreateUserModalOpen(false);
    setIsEditUserModalOpen(false);
    setEditingUser(null);
    resetForm();
  };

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
    editUser,
    addUser,
    closeUserModal,
  };
}
