import { Modal } from "@/shared/ui/Modal";
import { SimpleForm } from "@/shared/ui/SimpleForm";
import { Input } from "@/shared/ui/Input";

import { useAddUserForm } from "../hooks/useAddUserForm";
import { useUserModalContext } from "../hooks/useUserModalContext";

import { User } from "@/interfaces/user";

interface Props {
  createUser: (user: User) => void;
}

export function AddUserModal({ createUser }: Props) {
  const { isUserModalOpen, onCloseAddUserModal } = useUserModalContext();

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
