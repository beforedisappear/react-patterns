import { useUsers } from '@/services/user';

import { Modal } from '@/shared/ui/modal';

import { userModalStore } from '../model/user-modal.store';
import { UserForm } from '../ui/user-form';
import { useAddUserForm } from '../view-model/use-add-user-form';

type Props = {
  className?: string;
};

export const AddUserModal = (props: Props) => {
  const { className } = props;

  const { open, openChange } = userModalStore.use.addUserModal();

  const { createUser } = useUsers({ shouldFetch: false });

  const { dropForm, onSubmit, formValues, onChangeEmail, onChangeName, onChangeRole } =
    useAddUserForm({ createUser });

  const handleOpenChange = (open: boolean) => {
    if (!open) dropForm();
    openChange(open);
  };

  const handleSubmit = () => {
    onSubmit();
    handleOpenChange(false);
  };

  return (
    <Modal open={open} onOpenChange={handleOpenChange} className={className} title="Create user">
      <UserForm
        values={formValues}
        onChangeEmail={onChangeEmail}
        onChangeName={onChangeName}
        onChangeRole={onChangeRole}
        onSubmit={handleSubmit}
        onCancelClick={() => handleOpenChange(false)}
        submitButtonText="Create"
      />
    </Modal>
  );
};
