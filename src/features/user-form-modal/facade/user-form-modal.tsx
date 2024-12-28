import { FC } from "react";

import { Modal } from "@/shared/ui/modal.tsx";
import { handleSubmit } from "@/shared/lib/form.ts";

import { useUpsertUser } from "@/entities/users";

import { User, UserFormData } from "../domain.ts";

import { useUserForm } from "../view-model/use-user-form.ts";
import { getSubmitLabel } from "../view-model/get-submit-label.tsx";
import { getInitialData } from "../view-model/get-initial-data.ts";
import { useUserFormModalStore } from "../view-model/user-form-modal-store.ts";

import { FormLayout } from "../ui/form-layout.tsx";
import { FormActions } from "../ui/form-actions.tsx";
import { EmailField, NameField, RoleField } from "../ui/form-fields.tsx";

const useUserFormSubmit = (editingUser: User | null) => {
  const { createUser, updateUser } = useUpsertUser();

  const submit = ({ name, email, role }: UserFormData) => {
    if (editingUser) {
      updateUser({ id: editingUser.id, name, email, role });
      return;
    }
    createUser({ name, email, role });
  };

  return submit;
};

type UserFormProps = {
  isEdit: boolean;
  initialData: UserFormData;
  submit: (data: UserFormData) => void;
  cancel: () => void;
  onSuccess: () => void;
};

const UserForm: FC<UserFormProps> = ({
  isEdit,
  cancel,
  onSuccess,
  submit,
  initialData,
}) => {
  const { nameInputProps, emailInputProps, roleInputProps, reset, data } =
    useUserForm(initialData);

  const onSubmit = handleSubmit({
    data,
    reset,
    submit,
    onSuccess,
  });

  return (
    <FormLayout
      onSubmit={onSubmit}
      fields={
        <>
          <NameField {...nameInputProps} />
          <EmailField {...emailInputProps} />
          <RoleField {...roleInputProps} />
        </>
      }
      actions={
        <FormActions
          onCancel={cancel}
          submitLabel={getSubmitLabel({ isEdit })}
        />
      }
    ></FormLayout>
  );
};

export const UserFormModal = () => {
  const editingUser = useUserFormModalStore(({ editingUser }) => editingUser);
  const isUserModalOpen = useUserFormModalStore(
    ({ isUserModalOpen }) => isUserModalOpen,
  );
  const onClose = useUserFormModalStore(({ onClose }) => onClose);

  const submit = useUserFormSubmit(editingUser);

  return (
    <Modal
      isOpen={isUserModalOpen}
      title={editingUser ? "Edit User" : "Add User"}
      onClose={onClose}
    >
      <UserForm
        submit={submit}
        isEdit={!!editingUser}
        cancel={onClose}
        onSuccess={onClose}
        initialData={getInitialData(editingUser)}
      />
    </Modal>
  );
};
