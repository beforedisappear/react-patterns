import { CardForm } from "./card-form";
import { ModalLayout } from "./modal-layout";
import { useModalContext } from "./modal-context";
import { Card, Column, InitCard } from "../types";

export function CardModal({
  columns,
  updateCard,
  createCard,
}: {
  columns: Column[];
  updateCard: (card: Card) => Promise<void>;
  createCard: (card: InitCard) => Promise<void>;
}) {
  const {
    isCardModalOpen,
    editingCard,
    isEditCard,
    closeModal,
    activeColumnId,
  } = useModalContext();

  if (!isCardModalOpen) {
    return null;
  }

  return (
    <ModalLayout
      title={isEditCard ? "Edit Card" : "New Card"}
      onClose={closeModal}
    >
      <CardForm
        editingCard={editingCard}
        activeColumnId={activeColumnId}
        isEditCard={isEditCard}
        columns={columns}
        onUpdate={updateCard}
        onCreate={createCard}
        onClose={closeModal}
      />
    </ModalLayout>
  );
}
