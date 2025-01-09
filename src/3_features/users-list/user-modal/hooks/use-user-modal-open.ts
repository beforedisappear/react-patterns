import { userModalStore } from '../stores/user-modal.store';

export const useUserModalOpen = () => {
  const { openModal: openAddUserModal } = userModalStore.use.addUserModal();
  const { openModal: openEditUserModal } = userModalStore.use.editUserModal();

  return {
    openAddUserModal,
    openEditUserModal,
  };
};
