import { useState } from "react";
import { Card } from "./types";

export function useCardModal({ cards }: { cards: Card[] }) {
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [isCardModalEdit, setICardModalEdit] = useState(false);

  const clickAddCard = (columnId: string) => {
    setSelectedCard({
      title: "",
      description: "",
      columnId,
      id: crypto.randomUUID(),
      order: cards.filter((card) => card.columnId === columnId).length,
    });
  };

  const clickEditCard = (card: Card) => {
    setSelectedCard(card);
    setICardModalEdit(true);
  };

  const closeCardModal = () => {
    setSelectedCard(null);
    setICardModalEdit(false);
  };

  return {
    selectedCard,
    isCardModalOpen: !!selectedCard,
    isCardModalEdit,
    clickAddCard,
    clickEditCard,
    closeCardModal,
  };
}
