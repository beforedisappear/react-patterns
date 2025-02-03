import { useEvent } from "@/interfaces/event-emitter";
// import { useModalContext } from "../common/modal-context";
import { ModalLayout } from "../common/modal-layout";
import { User } from "../common/types";
import { useModal } from "../common/use-modal";
import { UserForm } from "../common/user-form";
import { useEditUserForm } from "./use-edit-user-form";

export function EditUserModal({
  updateUser,
}: {
  updateUser: (user: User) => Promise<void>;
}) {
  // const { editingUser, isEditUserModalOpen, closeModal } = useModalContext();

  const { editingUser, isEditUserModalOpen, closeModal, openEditUserModal } =
    useModal();

  useEvent("openEditUserModal", openEditUserModal);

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
