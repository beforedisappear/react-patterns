import { UsersList } from "@/features/users-table";
import { useUserFormModal, UserFormModal } from "@/features/user-form-modal";

export const UsersPage = () => {
  const { onAddUserModalOpen, handleEditUserModalOpen } = useUserFormModal();

  return (
    <>
      <UsersList
        onAddUserModalOpen={onAddUserModalOpen}
        handleEditUserModalOpen={handleEditUserModalOpen}
      />
      <UserFormModal />
    </>
  );
};
