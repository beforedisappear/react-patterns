import { Modal } from "@/shared/ui/modal";

import { getInitialData } from "../../view-model/get-initial-data";
import { useUserFormModalStore } from "../../view-model/user-form-modal-store";

import { UserForm } from "./user-form";
import { useUserFormSubmit } from "./use-user-form-submit";

export const UserFormModal = () => {
  const editingUser = useUserFormModalStore(({ editingUser }) => editingUser);
  const isUserModalOpen = useUserFormModalStore(
    ({ isUserModalOpen }) => isUserModalOpen,
  );
  const onClose = useUserFormModalStore(({ onClose }) => onClose);

  const submit = useUserFormSubmit(editingUser);

  return (
    <Modal
      isOpen={isUserModalOpen}
      title={editingUser ? "Edit User" : "Add User"}
      onClose={onClose}
    >
      <UserForm
        submit={submit}
        isEdit={!!editingUser}
        cancel={onClose}
        onSuccess={onClose}
        initialData={getInitialData(editingUser)}
      />
    </Modal>
  );
};
