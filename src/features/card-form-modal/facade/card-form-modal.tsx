import { FC } from "react";

import { Modal } from "@/shared/ui/modal.tsx";

import { useBoardStoreColumns } from "@/entities/board";

import { getInitialData } from "../view-model/get-initial-data.tsx";
import { useCardFormModalStore } from "../view-model/use-card-form-modal-store.ts";

import { CardForm } from "./card-form.tsx";
import { useCardFormSubmit } from "./use-card-form-submit.ts";

export const CardFormModal: FC = () => {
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
        submit={submit}
        cancel={onClose}
        onSuccess={onClose}
      />
    </Modal>
  );
};
