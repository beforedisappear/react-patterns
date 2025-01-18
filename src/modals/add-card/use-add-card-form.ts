import { useEffect, useState } from "react";
import { Card, InitCard } from "../common/types";

export function useAddCardForm({
  activeColumnId,
  createCard,
  closeModal,
}: {
  activeColumnId: string | null;
  createCard: (card: InitCard) => Promise<void>;
  closeModal: () => void;
}) {
  const defaultCard: InitCard = {
    title: "",
    description: "",
    columnId: "",
  };

  const [card, setCard] = useState<Card | InitCard>(defaultCard);

  useEffect(() => {
    if (activeColumnId) {
      setCard((prev) => ({ ...prev, columnId: activeColumnId }));
    }
  }, [activeColumnId]);

  const handleCardField = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setCard({ ...card, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await createCard({
      ...card,
      columnId: card.columnId || null,
    } as InitCard);

    resetCard();
    closeModal();
  };

  const resetCard = () => {
    setCard(defaultCard);
  };

  return {
    card,
    handleCardField,
    handleSubmit,
  };
}
