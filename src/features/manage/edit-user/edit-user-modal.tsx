import { useUsers } from "@/services/board";
import { ModalLayout } from "../common/modal-layout";
import { useModal } from "../common/use-modal";
import { UserForm } from "../common/user-form";
import { useEditUserForm } from "./use-edit-user-form";
import { globalEventEmitter } from "@/kernel/events";

export function EditUserModal() {
  const { editingUser, isEditUserModalOpen, closeModal, openEditUserModal } =
    useModal();

  const { updateUser } = useUsers({ shouldFetch: false });

  globalEventEmitter.useEvent("openEditUserModal", openEditUserModal);

  const { user, handleUserField, handleSubmit } = useEditUserForm({
    editingUser,
    updateUser,
    closeModal,
  });

  if (!isEditUserModalOpen) {
    return null;
  }

  return (
    <ModalLayout title="Edit User" onClose={closeModal}>
      <UserForm
        user={user}
        onChange={handleUserField}
        onSubmit={handleSubmit}
        onCancel={closeModal}
        submitText="Edit User"
      />
    </ModalLayout>
  );
}
