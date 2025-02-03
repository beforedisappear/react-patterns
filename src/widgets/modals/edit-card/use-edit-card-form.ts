import { useEffect, useState } from "react";
import { Card, DefaultCard } from "../common/types";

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

  const defaultCard: DefaultCard = {
    title: "",
    description: "",
    columnId: "",
  };

  const [card, setCard] = useState<Card | DefaultCard>(defaultCard);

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
