import { Modal } from "@/shared/ui/Modal";
import { SimpleForm } from "@/shared/ui/SimpleForm";
import { Input } from "@/shared/ui/Input";

import { useUserList } from "@/services/user";
import { useUserModal } from "../model/useUserModal";
import { useEditUserForm } from "../model/useEditUserForm";

import { globalEventEmmiter } from "@/kernel/events";

export function EditUserModal() {
  const { updateUser } = useUserList({ shouldFetch: false });

  const {
    onOpenEditUserModal,
    isUserModalOpen,
    onCloseEditUserModal,
    editingUser,
  } = useUserModal();

  globalEventEmmiter.useEvent("openEditUserModal", onOpenEditUserModal);

  const {
    name,
    email,
    role,
    handleNameChange,
    handleEmailChange,
    handleRoleChange,
  } = useEditUserForm({ editingUser });

  if (!editingUser) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    updateUser({
      id: editingUser.id,
      name,
      email,
      role,
    });

    onCloseEditUserModal();
  };

  return (
    <Modal
      title="Edit User"
      isOpen={isUserModalOpen}
      onClose={onCloseEditUserModal}
    >
      <SimpleForm onSubmit={handleSubmit} onCancel={onCloseEditUserModal}>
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
