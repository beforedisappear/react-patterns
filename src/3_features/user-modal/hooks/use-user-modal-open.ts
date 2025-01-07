import { useAddUserModal } from './use-add-user-modal';
import { useEditUserModal } from './use-edit-user-modal';

export const useUserModalOpen = () => {
  const editModal = useEditUserModal();
  const addModal = useAddUserModal();

  return {
    addModal: { ...addModal },
    editModal: { ...editModal },
  };
};
