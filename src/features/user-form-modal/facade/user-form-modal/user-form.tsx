import { FC } from "react";

import { handleSubmit } from "@/shared/lib/form";

import { UserFormData } from "../../domain";

import { useUserForm } from "../../view-model/use-user-form";
import { getSubmitLabel } from "../../view-model/get-submit-label";

import { FormLayout } from "../../ui/form-layout";
import { FormActions } from "../../ui/form-actions";
import { EmailField, NameField, RoleField } from "../../ui/form-fields";

type UserFormProps = {
  isEdit: boolean;
  initialData: UserFormData;
  submit: (data: UserFormData) => void;
  cancel: () => void;
  onSuccess: () => void;
};

export const UserForm: FC<UserFormProps> = ({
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
