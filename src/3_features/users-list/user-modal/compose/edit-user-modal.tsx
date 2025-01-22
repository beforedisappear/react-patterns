import { useUsers } from '@/services/user';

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
  const { updateUser } = useUsers({ shouldFetch: false });

  const { dropForm, onSubmit, onChangeEmail, onChangeName, onChangeRole, formValues } =
    useEditUserForm({
      editingUser,
      updateUser,
    });

  const handleOpenChange = (open: boolean) => {
    if (!open) dropForm();
    openChange(open);
  };

  const handleSubmit = () => {
    onSubmit(formValues);
    handleOpenChange(false);
  };

  return (
    <Modal open={open} onOpenChange={handleOpenChange} className={className} title="Update user">
      <UserForm
        onChangeEmail={onChangeEmail}
        onChangeName={onChangeName}
        onChangeRole={onChangeRole}
        values={formValues}
        onSubmit={handleSubmit}
        onCancelClick={() => handleOpenChange(false)}
        submitButtonText="Update"
      />
    </Modal>
  );
};
