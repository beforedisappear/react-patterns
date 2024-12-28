import { UsersTable } from "@/features/users-table";
import { useUserFormModal, UserFormModal } from "@/features/user-form-modal";

export const UsersPage = () => {
  const { onAddUserModalOpen, handleEditUserModalOpen } = useUserFormModal();

  return (
    <>
      <UsersTable
        onAddUserModalOpen={onAddUserModalOpen}
        handleEditUserModalOpen={handleEditUserModalOpen}
      />
      <UserFormModal />
    </>
  );
};
