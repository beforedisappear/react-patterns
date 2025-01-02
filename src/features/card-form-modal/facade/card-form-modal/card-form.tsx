import { FC } from "react";

import { handleSubmit } from "@/shared/lib/form";

import { getUserFilterBySearchQuery } from "@/entities/users";

import { FormLayout } from "../../ui/form-layout";
import { TitleField } from "../../ui/title-field";
import { DescriptionField } from "../../ui/description-field";

import { CardFormData, Column, User } from "../../domain";

import { useCardForm } from "../../view-model/use-card-form";
import { getSubmitLabel } from "../../view-model/get-submit-label";

import { FormActions } from "../../ui/form-actions";
import { ColumnSelect } from "../../ui/column-select";
import { SearchableUserSelect } from "../../ui/searchable-user-select";

type CardFormProps = {
  isEdit: boolean;
  columns: Column[];
  users: User[];
  initialData: CardFormData;
  submit: (data: CardFormData) => void;
  cancel: () => void;
  onSuccess: () => void;
};

export const CardForm: FC<CardFormProps> = ({
  initialData,
  columns,
  users,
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
    userIdSelectProps,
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
      <SearchableUserSelect
        users={users}
        getUserFilterBySearchQuery={getUserFilterBySearchQuery}
        {...userIdSelectProps}
      />
      {isEdit && <ColumnSelect columns={columns} {...columnIdSelectProps} />}
      <FormActions onCancel={cancel} submitLabel={getSubmitLabel({ isEdit })} />
    </FormLayout>
  );
};
