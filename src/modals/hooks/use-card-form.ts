import { useState } from "react";
import { Card, InitCard } from "../types";

export function useCardForm({
  editingCard,
  activeColumnId,
  onUpdate,
  onCreate,
  onClose,
}: {
  editingCard: Card | null;
  activeColumnId: string | null;
  onUpdate: (card: Card) => Promise<void>;
  onCreate: (card: InitCard) => Promise<void>;
  onClose: () => void;
}) {
  const initCard: InitCard = {
    title: "",
    description: "",
    columnId: activeColumnId || "",
  };

  const [card, setCard] = useState<Card | InitCard>(
    () => editingCard || initCard,
  );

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
      await onUpdate({ ...card, columnId: card.columnId || null } as Card);
    } else {
      await onCreate({
        ...card,
        columnId: card.columnId || null,
      } as InitCard);
    }
    onClose();
  };

  const isEditCard = !!editingCard;

  return {
    card,
    isEditCard,
    handleCardField,
    handleSubmit,
  };
}
