import { User } from "../domain.ts";
import { useUserFormModalStore } from "../view-model/user-form-modal-store.ts";

export const useUserFormModal = () => {
  const setIsUserModalOpen = useUserFormModalStore(
    ({ setIsUserModalOpen }) => setIsUserModalOpen,
  );

  const setEditingUser = useUserFormModalStore(
    ({ setEditingUser }) => setEditingUser,
  );

  const onAddUserModalOpen = () => setIsUserModalOpen(true);

  const handleEditUserModalOpen = (user: User) => () => {
    setEditingUser(user);
    setIsUserModalOpen(true);
  };

  return {
    onAddUserModalOpen,
    handleEditUserModalOpen,
  };
};
