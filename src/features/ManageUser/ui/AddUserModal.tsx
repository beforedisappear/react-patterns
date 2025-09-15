import { Modal } from "@/shared/ui/Modal";
import { SimpleForm } from "@/shared/ui/SimpleForm";
import { Input } from "@/shared/ui/Input";

import { useAddUserForm } from "../model/useAddUserForm";
import { useUserList } from "@/services/user";

import { globalEventEmmiter } from "@/kernel/events";
import { useUserModal } from "../model/useUserModal";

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
      <SimpleForm onSubmit={handleSubmit} onCancel={onCloseAddUserModal}>
        <Input
          type="text"
          placeholder="Name"
          value={name}
          onChange={handleNameChange}
        />
        <Input
          type="email"
          placeholder="Email"
          value={email}
          onChange={handleEmailChange}
        />
        <Input
          type="text"
          placeholder="Role"
          value={role}
          onChange={handleRoleChange}
        />
      </SimpleForm>
    </Modal>
  );
}
