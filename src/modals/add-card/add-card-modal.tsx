import { CardForm } from "../common/card-form";
import { useModalContext } from "../common/modal-context";
import { ModalLayout } from "../common/modal-layout";
import { useAddCardForm } from "./use-add-card-form";
import { InitCard } from "../common/types";

export function AddCardModal({
  createCard,
}: {
  createCard: (card: InitCard) => Promise<void>;
}) {
  const { isAddCardModalOpen, closeModal, activeColumnId } = useModalContext();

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
