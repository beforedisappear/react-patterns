import { useEffect, useMemo, useState } from "react";
import { Card, InitCard } from "../types";

export function useCardForm({
  editingCard,
  activeColumnId,
  updateCard,
  createCard,
  closeModal,
}: {
  editingCard: Card | null;
  activeColumnId: string | null;
  updateCard: (card: Card) => Promise<void>;
  createCard: (card: InitCard) => Promise<void>;
  closeModal: () => void;
}) {
  const isEditCard = !!editingCard;

  const initCard: InitCard = useMemo(
    () => ({
      title: "",
      description: "",
      columnId: activeColumnId || "",
    }),
    [activeColumnId],
  );

  const [card, setCard] = useState<Card | InitCard>(initCard);

  useEffect(() => {
    if (isEditCard) {
      setCard(editingCard as Card);
    } else {
      setCard(initCard as InitCard);
    }
  }, [editingCard, isEditCard, initCard]);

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
    } else {
      await createCard({
        ...card,
        columnId: card.columnId || null,
      } as InitCard);
    }
    setCard(initCard);
    closeModal();
  };

  return {
    card,
    isEditCard,
    handleCardField,
    handleSubmit,
  };
}
