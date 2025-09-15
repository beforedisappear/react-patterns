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
    formData,
    handleNameChange,
    handleEmailChange,
    handleRoleChange,
    clearFormValues,
  } = useEditUserForm({ editingUser });

  if (!editingUser) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    updateUser({
      id: editingUser.id,
      name: formData.name,
      email: formData.email,
      role: formData.role,
    });

    onCloseEditUserModal();
    clearFormValues();
  };

  return (
    <Modal
      title="Edit User"
      isOpen={isUserModalOpen}
      onClose={onCloseEditUserModal}
    >
      <UserForm
        name={formData.name}
        email={formData.email}
        role={formData.role}
        handleNameChange={handleNameChange}
        handleEmailChange={handleEmailChange}
        handleRoleChange={handleRoleChange}
        onSubmit={handleSubmit}
        onCancel={onCloseEditUserModal}
      />
    </Modal>
  );
}
