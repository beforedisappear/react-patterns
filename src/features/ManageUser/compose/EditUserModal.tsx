import { Modal } from "@/shared/ui/Modal";

import { useUserList } from "@/services/user";
import { useUserModal } from "../model/useUserModal";
import { useEditUserForm } from "../view-model/useEditUserForm";
import { UserForm } from "../ui/UserForm";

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
      <UserForm
        name={name}
        email={email}
        role={role}
        handleNameChange={handleNameChange}
        handleEmailChange={handleEmailChange}
        handleRoleChange={handleRoleChange}
        onSubmit={handleSubmit}
        onCancel={onCloseEditUserModal}
      />
    </Modal>
  );
}
