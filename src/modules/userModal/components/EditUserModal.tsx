import { Modal } from "@/shared/ui/Modal";
import { SimpleForm } from "@/shared/ui/SimpleForm";
import { Input } from "@/shared/ui/Input";
import { User } from "@/interfaces/user";

import { useUserModalContext } from "../hooks/useUserModalContext";
import { useEditUserForm } from "../hooks/useEditUserForm";

interface Props {
  updateUser: (user: User) => void;
}

export function EditUserModal({ updateUser }: Props) {
  const { isUserModalOpen, onCloseEditUserModal, editingUser } =
    useUserModalContext();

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
