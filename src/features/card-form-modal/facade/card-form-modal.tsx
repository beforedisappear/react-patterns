import { FC } from "react";

import { Modal } from "@/shared/ui/modal.tsx";
import { handleSubmit } from "@/shared/lib/form.ts";

import { getUserFilterBySearchQuery, useUsers } from "@/entities/users";
import { useBoardStoreColumns, useUpsertCard } from "@/entities/board";

import { Card, CardFormData, Column, User } from "../domain.ts";

import { useCardForm } from "../view-model/use-card-form.ts";
import { getInitialData } from "../view-model/get-initial-data.tsx";
import { getSubmitLabel } from "../view-model/get-submit-label.tsx";
import { useCardFormModalStore } from "../view-model/use-card-form-modal-store.ts";

import { FormLayout } from "../ui/form-layout.tsx";
import { TitleField } from "../ui/title-field.tsx";
import { DescriptionField } from "../ui/description-field.tsx";
import { ColumnSelect } from "../ui/column-select.tsx";
import { FormActions } from "../ui/form-actions.tsx";
import { SearchableUserSelect } from "../ui/searchable-user-select.tsx";

const useCardFormSubmit = (
  editingCard: Card | null,
  activeColumnId: string | null,
) => {
  const { createCard, updateCard } = useUpsertCard();

  const submit = (data: CardFormData) => {
    const { cardColumnId, cardTitle, cardDescription, cardUserId } = data;

    const columnId = editingCard ? cardColumnId : activeColumnId;

    if (editingCard) {
      updateCard({
        id: editingCard.id,
        title: cardTitle,
        description: cardDescription,
        columnId: columnId === "" ? null : columnId,
        order: editingCard.order,
        userId: cardUserId,
      });
      return;
    }

    if (columnId) {
      createCard({
        columnId,
        title: cardTitle,
        description: cardDescription,
        userId: cardUserId,
      });
    }
  };

  return submit;
};

type CardFormProps = {
  isEdit: boolean;
  columns: Column[];
  users: User[];
  initialData: CardFormData;
  submit: (data: CardFormData) => void;
  cancel: () => void;
  onSuccess: () => void;
};

const CardForm: FC<CardFormProps> = ({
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

export const CardFormModal: FC = () => {
  const users = useUsers();
  const columns = useBoardStoreColumns();

  const { isCardModalOpen, onClose, editingCard, activeColumnId } =
    useCardFormModalStore();

  const submit = useCardFormSubmit(editingCard, activeColumnId);

  return (
    <Modal
      isOpen={isCardModalOpen}
      title={editingCard ? "Edit Card" : "Add Card"}
      onClose={onClose}
    >
      <CardForm
        isEdit={!!editingCard}
        initialData={getInitialData(editingCard, activeColumnId)}
        columns={columns}
        users={users}
        submit={submit}
        cancel={onClose}
        onSuccess={onClose}
      />
    </Modal>
  );
};
