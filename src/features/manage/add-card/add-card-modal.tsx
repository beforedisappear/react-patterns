import { CardForm } from "../common/card-form";
import { ModalLayout } from "../common/modal-layout";
import { useModal } from "../common/use-modal";
import { useAddCardForm } from "./use-add-card-form";
import { globalEventEmitter } from "@/kernel/events";
import { useCards } from "@/services/board";

export function AddCardModal() {
  const { isAddCardModalOpen, closeModal, activeColumnId, openAddCardModal } =
    useModal();

  const { createCard } = useCards({ shouldFetch: false });

  globalEventEmitter.useEvent("openAddCardModal", openAddCardModal);

  const { card, handleCardField, handleSubmit } = useAddCardForm({
    activeColumnId,
    createCard,
    closeModal,
  });

  if (!isAddCardModalOpen) {
    return null;
  }

  return (
    <ModalLayout title="New Card" onClose={closeModal}>
      <CardForm
        card={card}
        handleCardField={handleCardField}
        handleSubmit={handleSubmit}
        onClose={closeModal}
        submitText="Add Card"
      />
    </ModalLayout>
  );
}
