import { Card } from "@/interfaces/todolist";
import { useState } from "react";

export function useCardModal() {
  const [selectedCard, setSelectedCard] = useState<Omit<Card, "order"> | null>(
    null,
  );
  const [isCardModalEdit, setICardModalEdit] = useState(false);
  const [idOpenedModal, setIdOpenedModal] = useState<
    "add-card" | "update-card" | ""
  >("");

  const clickAddCard = (columnId: string) => {
    setSelectedCard({
      title: "",
      description: "",
      columnId,
      id: crypto.randomUUID(),
      // order: cards.filter((card) => card.columnId === columnId).length,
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
