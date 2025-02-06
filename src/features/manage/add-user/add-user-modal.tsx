import { useUsers } from "@/services/board";
import { ModalLayout } from "../common/modal-layout";
import { useModal } from "../common/use-modal";
import { UserForm } from "../common/user-form";
import { useAddUserForm } from "./use-add-user-form";
import { globalEventEmitter } from "@/kernel/events";

export function AddUserModal() {
  const { isAddUserModalOpen, closeModal, openAddUserModal } = useModal();
  const { createUser } = useUsers({ shouldFetch: false });

  globalEventEmitter.useEvent("openAddUserModal", openAddUserModal);

  const { user, handleUserField, handleSubmit } = useAddUserForm({
    createUser,
    closeModal,
  });

  if (!isAddUserModalOpen) {
    return null;
  }

  return (
    <ModalLayout title="New User" onClose={closeModal}>
      <UserForm
        user={user}
        onChange={handleUserField}
        onSubmit={handleSubmit}
        onCancel={closeModal}
        submitText="Add User"
      />
    </ModalLayout>
  );
}
