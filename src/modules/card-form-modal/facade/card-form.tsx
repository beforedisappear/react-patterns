import { FC } from "react";

import { handleSubmit } from "../../../shared/lib/form.ts";

import { CardFormData, Column } from "../domain.ts";

import { useCardForm } from "../view-model/use-card-form.ts";
import { getSubmitLabel } from "../view-model/get-submit-label.tsx";

import { FormLayout } from "../ui/form-layout.tsx";
import { TitleField } from "../ui/title-field.tsx";
import { DescriptionField } from "../ui/description-field.tsx";
import { FormActions } from "../ui/form-actions.tsx";
import { ColumnSelect } from "../ui/column-select.tsx";

type CardFormProps = {
  isEdit: boolean;
  columns: Column[];
  initialData: CardFormData;
  submit: (data: CardFormData) => void;
  cancel: () => void;
  onSuccess: () => void;
};

export const CardForm: FC<CardFormProps> = ({
  initialData,
  columns,
  submit,
  cancel,
  isEdit,
  onSuccess,
}) => {
  const {
    data,
    reset,
    descriptionTextareaProps,
    columnIdSelectProps,
    titleInputProps,
  } = useCardForm(initialData);

  const onSubmit = handleSubmit({
    data,
    submit,
    reset,
    onSuccess,
  });

  return (
    <FormLayout onSubmit={onSubmit}>
      <TitleField {...titleInputProps} />
      <DescriptionField {...descriptionTextareaProps} />
      {isEdit && <ColumnSelect columns={columns} {...columnIdSelectProps} />}
      <FormActions onCancel={cancel} submitLabel={getSubmitLabel({ isEdit })} />
    </FormLayout>
  );
};
