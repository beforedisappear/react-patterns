import { CardForm } from "../common/card-form";
import { ModalLayout } from "../common/modal-layout";
import { useEditCardForm } from "./use-edit-card-form";
import { Card, Column } from "../common/types";
import { useModal } from "../common/use-modal";
import { globalEventEmitter } from "@/interfaces/modal-events";

export function EditCardModal({
  columns,
  updateCard,
}: {
  columns: Column[];
  updateCard: (card: Card) => Promise<void>;
}) {
  const { isEditCardModalOpen, editingCard, closeModal, openEditCardModal } =
    useModal();

  globalEventEmitter.useEvent("openEditCardModal", openEditCardModal);

  const { card, isEditCard, handleCardField, handleSubmit } = useEditCardForm({
    editingCard,
    updateCard,
    closeModal,
  });

  if (!isEditCardModalOpen) {
    return null;
  }

  return (
    <ModalLayout title="Edit Card" onClose={closeModal}>
      <CardForm
        card={card}
        isEditCard={isEditCard}
        columns={columns}
        handleCardField={handleCardField}
        handleSubmit={handleSubmit}
        onClose={closeModal}
        submitText="Edit Card"
      />
    </ModalLayout>
  );
}
