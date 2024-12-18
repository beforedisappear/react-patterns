import { FC } from "react";
import { useStore } from "../../../shared/store";
import { Modal } from "../../../shared/ui/modal.tsx";

import { useUpsertCard } from "../../../entities/board";

import { getInitialData } from "../view-model/get-initial-data.tsx";
import { useCardFormSubmit } from "../view-model/use-card-form-submit.ts";
import { Card, Column } from "../domain.ts";
import { CardForm } from "./card-form.tsx";

type CardFormModalProps = {
  isOpen: boolean;
  onClose: () => void;
  editingCard: Card | null;
  activeColumnId: string | null;
  columns: Column[];
};

export const CardFormModal: FC<CardFormModalProps> = ({
  isOpen,
  onClose,
  editingCard,
  columns,
  activeColumnId,
}) => {
  const store = useStore();
  const { createCard, updateCard } = useUpsertCard(store);
  const submit = useCardFormSubmit(
    editingCard,
    activeColumnId,
    createCard,
    updateCard,
    onClose,
  );

  return (
    <Modal
      isOpen={isOpen}
      title={editingCard ? "Edit Card" : "Add Card"}
      onClose={onClose}
    >
      <CardForm
        initialData={getInitialData(editingCard, activeColumnId)}
        submit={submit}
        cancel={onClose}
        columns={columns}
        isEdit={!!editingCard}
      />
    </Modal>
  );
};
