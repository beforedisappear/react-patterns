import { FC } from "react";
import { handleSubmit } from "../../../shared/lib/form.ts";

import { ColumnFormData } from "../domain.ts";

import { useColumnForm } from "../view-model/use-column-form.ts";
import { getSubmitLabel } from "../view-model/get-submit-label.tsx";

import { FormLayout } from "../ui/form-layout.tsx";
import { TitleField } from "../ui/title-field.tsx";
import { FormActions } from "../ui/form-actions.tsx";

type ColumnFormProps = {
  isEdit: boolean;
  initialData: ColumnFormData;
  submit: (data: ColumnFormData) => void;
  cancel: () => void;
  onSuccess: () => void;
};

export const ColumnForm: FC<ColumnFormProps> = ({
  initialData,
  submit,
  isEdit,
  cancel,
  onSuccess,
}) => {
  const { reset, data, titleInputProps } = useColumnForm(initialData);

  const onSubmit = handleSubmit({
    data,
    reset,
    submit,
    onSuccess,
  });

  return (
    <FormLayout onSubmit={onSubmit}>
      <TitleField {...titleInputProps} />
      <FormActions onCancel={cancel} submitLabel={getSubmitLabel({ isEdit })} />
    </FormLayout>
  );
};
