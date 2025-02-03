import { useEffect, useState } from "react";
import { Card, DefaultCard } from "../common/types";

export function useAddCardForm({
  activeColumnId,
  createCard,
  closeModal,
}: {
  activeColumnId: string | null;
  createCard: (card: DefaultCard) => Promise<void>;
  closeModal: () => void;
}) {
  const defaultCard: DefaultCard = {
    title: "",
    description: "",
    columnId: "",
  };

  const [card, setCard] = useState<Card | DefaultCard>(defaultCard);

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
    } as DefaultCard);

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
