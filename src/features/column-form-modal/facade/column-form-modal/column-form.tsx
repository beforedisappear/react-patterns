import { FC } from "react";

import { handleSubmit } from "@/shared/lib/form";

import { ColumnFormData } from "../../domain";

import { useColumnForm } from "../../view-model/use-column-form";
import { getSubmitLabel } from "../../view-model/get-submit-label";

import { FormLayout } from "../../ui/form-layout";
import { TitleField } from "../../ui/title-field";
import { FormActions } from "../../ui/form-actions";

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
