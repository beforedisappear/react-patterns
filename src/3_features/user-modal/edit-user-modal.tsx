import { Modal } from '@/shared/ui/modal';

import { useEditUserForm } from './hooks/use-edit-user-form';
import { useEditUserModal } from './hooks/use-edit-user-modal';
import { UserForm } from './ui/user-form';

type Props = {
  className?: string;
};

export const EditUserModal = (props: Props) => {
  const { className } = props;

  const { open, setOpen, editingUser } = useEditUserModal();

  const {
    dropForm,
    email,
    name,
    onSubmit,
    role,
    setEmail,
    setName,
    setRole,
  } = useEditUserForm({ editingUser });

  const handleOpenChange = (open: boolean) => {
    if (!open) dropForm();
    setOpen(open);
  };

  const handleSubmit = () => {
    onSubmit();
    handleOpenChange(false);
  };

  return (
    <Modal
      open={open}
      onOpenChange={handleOpenChange}
      className={className}
      title="Update user"
    >
      <UserForm
        email={email}
        name={name}
        role={role}
        onChangeEmail={setEmail}
        onChangeName={setName}
        onChangeRole={setRole}
        onSubmit={handleSubmit}
        onCancelClick={() => handleOpenChange(false)}
        submitButtonText="Update"
      />
    </Modal>
  );
};
