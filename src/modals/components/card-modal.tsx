import { CardForm } from "./card-form";
import { ModalLayout } from "./modal-layout";
import { useModalContext } from "./modal-context";
import { Card, Column, InitCard } from "../types";
import { useCardForm } from "../hooks/use-card-form";

export function CardModal({
  columns,
  updateCard,
  createCard,
}: {
  columns: Column[];
  updateCard: (card: Card) => Promise<void>;
  createCard: (card: InitCard) => Promise<void>;
}) {
  const { isCardModalOpen, editingCard, closeModal, activeColumnId } =
    useModalContext();

  const { card, isEditCard, handleCardField, handleSubmit } = useCardForm({
    editingCard,
    activeColumnId,
    updateCard,
    createCard,
    closeModal,
  });

  if (!isCardModalOpen) {
    return null;
  }

  return (
    <ModalLayout
      title={isEditCard ? "Edit Card" : "New Card"}
      onClose={closeModal}
    >
      <CardForm
        card={card}
        isEditCard={isEditCard}
        columns={columns}
        handleCardField={handleCardField}
        handleSubmit={handleSubmit}
        onClose={closeModal}
      />
    </ModalLayout>
  );
}
