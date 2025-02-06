import { useState, type Dispatch, type SetStateAction } from "react";

import { useCardEdit } from "./use-card-edit";
import { Card, Column } from "../../shared/types";

export function useCardModal({
  activeColumnId,
  setActiveColumnId,
}: {
  activeColumnId: null | string;
  setActiveColumnId: Dispatch<SetStateAction<string | null>>;
}) {
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);

  const {
    editingCard,
    setEditingCard,
    cardTitle,
    cardDescription,
    cardColumnId,
    setCardTitle,
    setCardDescription,
    setCardColumnId,
  } = useCardEdit(activeColumnId);

  const editCard = (card: Card) => {
    setEditingCard(card);
    setIsCardModalOpen(true);
  };

  const addCard = (columnId: Column["id"]) => {
    setActiveColumnId(columnId);
    setIsCardModalOpen(true);
  };

  const closeCardModal = () => {
    setIsCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
  };

  return {
    isCardModalOpen,
    cardEdit: {
      editingCard,
      setEditingCard,
      cardTitle,
      setCardTitle,
      cardDescription,
      setCardDescription,
      cardColumnId,
      setCardColumnId,
    },
    setIsCardModalOpen,
    editCard,
    addCard,
    closeCardModal,
  };
}
