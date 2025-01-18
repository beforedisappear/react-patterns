import { useEffect, useState } from "react";
import { Card, InitCard } from "../common/types";

export function useEditCardForm({
  editingCard,
  updateCard,
  closeModal,
}: {
  editingCard: Card | null;
  updateCard: (card: Card) => Promise<void>;
  closeModal: () => void;
}) {
  const isEditCard = !!editingCard;

  const defaultCard: InitCard = {
    title: "",
    description: "",
    columnId: "",
  };

  const [card, setCard] = useState<Card | InitCard>(defaultCard);

  useEffect(() => {
    if (editingCard) {
      setCard(editingCard as Card);
    }
  }, [editingCard]);

  const handleCardField = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setCard({ ...card, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editingCard) {
      await updateCard({ ...card, columnId: card.columnId || null } as Card);
    }
    resetCard();
    closeModal();
  };

  const resetCard = () => {
    setCard(defaultCard);
  };

  return {
    card,
    isEditCard,
    handleCardField,
    handleSubmit,
  };
}
