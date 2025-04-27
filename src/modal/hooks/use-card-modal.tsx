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
  const [isCreateCardModalOpen, setIsCreateCardModalOpen] = useState(false);
  const [isEditCardModalOpen, setIsEditCardModalOpen] = useState(false);
  const {
    editingCard,
    setEditingCard,
    cardTitle,
    cardDescription,
    cardColumnId,
    setCardTitle,
    setCardDescription,
    setCardColumnId,
    cardAssign,
    setCardAssign,
  } = useCardEdit(activeColumnId);

  const editCard = (card: Card) => {
    setEditingCard(card);
    setIsEditCardModalOpen(true);
  };

  const addCard = (columnId: Column["id"]) => {
    setActiveColumnId(columnId);
    setIsCreateCardModalOpen(true);
  };

  const closeCardModal = () => {
    setIsCreateCardModalOpen(false);
    setIsEditCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
  };

  return {
    isCreateCardModalOpen,
    isEditCardModalOpen,
    cardEdit: {
      editingCard,
      setEditingCard,
      cardTitle,
      setCardTitle,
      cardDescription,
      setCardDescription,
      cardColumnId,
      setCardColumnId,
      cardAssign,
      setCardAssign,
    },
    setIsCreateCardModalOpen,
    setIsEditCardModalOpen,
    editCard,
    addCard,
    closeCardModal,
  };
}
