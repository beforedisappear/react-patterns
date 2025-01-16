import { useContext } from "react";
import { CardForm } from "./card-form";
import { ModalLayout } from "./modal-layout";
import { modalContext } from "./modal-context";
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
  const context = useContext(modalContext);

  if (!context) {
    throw new Error("useModalOpen must be used within a ModalProvider");
  }

  const { isCardModalOpen, editingCard, closeModal, activeColumnId } = context;

  if (!isCardModalOpen) {
    return null;
  }

  return (
    <ModalLayout
      title={editingCard ? "Edit Card" : "New Card"}
      onClose={closeModal}
    >
      <CardForm
        editingCard={editingCard}
        activeColumnId={activeColumnId}
        columns={columns}
        onUpdate={updateCard}
        onCreate={createCard}
        onClose={closeModal}
      />
    </ModalLayout>
  );
}
