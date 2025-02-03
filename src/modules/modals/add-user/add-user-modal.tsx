import { ModalLayout } from "../common/modal-layout";
import { DefaultUser } from "../common/types";
import { useModal } from "../common/use-modal";
import { UserForm } from "../common/user-form";
import { useAddUserForm } from "./use-add-user-form";
import { globalEventEmitter } from "@/interfaces/modal-events";

export function AddUserModal({
  createUser,
}: {
  createUser: (user: DefaultUser) => Promise<void>;
}) {
  const { isAddUserModalOpen, closeModal, openAddUserModal } = useModal();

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
