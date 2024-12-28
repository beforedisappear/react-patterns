import { Modal } from "@/shared/ui/modal.tsx";

import { useUpsertUser } from "@/entities/users";

import { User, UserFormData } from "../domain.ts";

import { getInitialData } from "../view-model/get-initial-data.ts";
import { useUserFormModalStore } from "../view-model/user-form-modal-store.ts";

import { UserForm } from "./user-form.tsx";

const useUserFormSubmit = (editingUser: User | null) => {
  const { createUser, updateUser } = useUpsertUser();

  const submit = ({ name, email, role }: UserFormData) => {
    if (editingUser) {
      updateUser({ id: editingUser.id, name, email, role });
      return;
    }
    createUser({ name, email, role });
  };

  return submit;
};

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
