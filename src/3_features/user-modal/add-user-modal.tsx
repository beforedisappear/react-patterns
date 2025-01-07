import { Modal } from '@/shared/ui/modal';

import { useAddUserForm } from './hooks/use-add-user-form';
import { useAddUserModal } from './hooks/use-add-user-modal';
import { UserForm } from './ui/user-form';

type Props = {
  className?: string;
};

export const AddUserModal = (props: Props) => {
  const { className } = props;

  const { open, setOpen } = useAddUserModal();

  const {
    dropForm,
    email,
    name,
    onSubmit,
    role,
    setEmail,
    setName,
    setRole,
  } = useAddUserForm();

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
      title="Create user"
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
        submitButtonText="Create"
      />
    </Modal>
  );
};
