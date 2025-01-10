import { Modal } from '@/shared/ui/modal';

import { userModalStore } from '../model/user-modal.store';
import { UserForm } from '../ui/user-form';
import { useEditUserForm } from '../view-model/use-edit-user-form';

type Props = {
  className?: string;
};

export const EditUserModal = (props: Props) => {
  const { className } = props;

  const { open, editingUser, openChange } = userModalStore.use.editUserModal();

  const { dropForm, email, name, onSubmit, role, setEmail, setName, setRole } = useEditUserForm({
    editingUser,
  });

  const handleOpenChange = (open: boolean) => {
    if (!open) dropForm();
    openChange(open);
  };

  const handleSubmit = () => {
    onSubmit();
    handleOpenChange(false);
  };

  return (
    <Modal open={open} onOpenChange={handleOpenChange} className={className} title="Update user">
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
