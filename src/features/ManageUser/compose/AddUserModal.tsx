import { Modal } from "@/shared/ui/Modal";

import { useAddUserForm } from "../view-model/useAddUserForm";
import { useUserList } from "@/services/user";

import { globalEventEmmiter } from "@/kernel/events";
import { useUserModal } from "../model/useUserModal";
import { UserForm } from "../ui/UserForm";

export function AddUserModal() {
  const { createUser } = useUserList({ shouldFetch: false });

  const { onOpenAddUserModal, isUserModalOpen, onCloseAddUserModal } =
    useUserModal();

  globalEventEmmiter.useEvent("openAddUserModal", onOpenAddUserModal);

  const {
    name,
    email,
    role,
    handleNameChange,
    handleEmailChange,
    handleRoleChange,
  } = useAddUserForm();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    createUser({
      id: crypto.randomUUID(),
      name,
      email,
      role,
    });

    onCloseAddUserModal();
  };

  return (
    <Modal
      title="Add User"
      isOpen={isUserModalOpen}
      onClose={onCloseAddUserModal}
    >
      <UserForm
        name={name}
        email={email}
        role={role}
        handleNameChange={handleNameChange}
        handleEmailChange={handleEmailChange}
        handleRoleChange={handleRoleChange}
        onSubmit={handleSubmit}
        onCancel={onCloseAddUserModal}
      />
    </Modal>
  );
}
