import { useState } from "react";
import { Card } from "../../hooks/types";

export function useCardModal() {
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [isCardModalEdit, setICardModalEdit] = useState(false);
  const [idOpenedModal, setIdOpenedModal] = useState<
    "add-card" | "update-card" | ""
  >("");

  const clickAddCard = (columnId: string, cards: Card[]) => {
    setSelectedCard({
      title: "",
      description: "",
      columnId,
      id: crypto.randomUUID(),
      order: cards.filter((card) => card.columnId === columnId).length,
    });

    setIdOpenedModal("add-card");
  };

  const clickEditCard = (card: Card) => {
    setSelectedCard(card);
    setICardModalEdit(true);
    setIdOpenedModal("update-card");
  };

  const closeCardModal = () => {
    setSelectedCard(null);
    setICardModalEdit(false);
    setIdOpenedModal("");
  };

  return {
    selectedCard,
    isCardModalOpen: !!selectedCard,
    isCardModalEdit,
    clickAddCard,
    clickEditCard,
    closeCardModal,
    idOpenedModal,
  };
}
