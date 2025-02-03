import { CardForm } from "../common/card-form";
import { ModalLayout } from "../common/modal-layout";
import { DefaultCard } from "../common/types";
import { useModal } from "../common/use-modal";
import { useAddCardForm } from "./use-add-card-form";
import { globalEventEmitter } from "@/interfaces/modal-events";

export function AddCardModal({
  createCard,
}: {
  createCard: (card: DefaultCard) => Promise<void>;
}) {
  const { isAddCardModalOpen, closeModal, activeColumnId, openAddCardModal } =
    useModal();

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
