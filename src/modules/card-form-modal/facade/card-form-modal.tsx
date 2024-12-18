import { FC } from "react";
import { useStore } from "../../../shared/store";
import { Modal } from "../../../shared/ui/modal.tsx";

import { useUpsertCard } from "../../../entities/board";

import { Column } from "../domain.ts";
import { getInitialData } from "../view-model/get-initial-data.tsx";
import { useCardFormSubmit } from "../view-model/use-card-form-submit.ts";
import { useCardFormModalStore } from "../view-model/use-card-form-modal-store.ts";

import { CardForm } from "./card-form.tsx";

type CardFormModalProps = {
  columns: Column[];
};

export const CardFormModal: FC<CardFormModalProps> = ({ columns }) => {
  const store = useStore();
  const { isCardModalOpen, onClose, editingCard, activeColumnId } =
    useCardFormModalStore();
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
      isOpen={isCardModalOpen}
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
