import { TUser } from '@/services/user';

import { editUserModalStore } from '../stores/edit-user-modal.store';

export const useEditUserModal = () => {
  const open = editUserModalStore.use.open();
  const editingUser = editUserModalStore.use.editingUser();
  const setEditingUser = editUserModalStore.use.setEditingUser();
  const setOpen = editUserModalStore.use.setOpen();

  const openEditUserModal = (user: TUser) => {
    setEditingUser(user);
    setOpen(true);
  };

  return {
    open,
    setOpen,
    openEditUserModal,
    editingUser,
  };
};
