import { addUserModalStore } from '../stores/add-user-modal.store';

export const useAddUserModal = () => {
  const open = addUserModalStore.use.open();
  const setOpen = addUserModalStore.use.setOpen();

  return {
    setOpen,
    open,
  };
};
