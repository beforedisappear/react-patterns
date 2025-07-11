import { useState, type Dispatch, type SetStateAction } from "react";

import { useCardEvent } from "@/interfaces/card-modal-events";

import { useCardEdit } from "./use-card-edit";

import type { Column } from "@/interfaces/column-modal-events";
import type { Card } from "@/interfaces/card-modal-events";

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

  useCardEvent("editCard", (card: Card) => {
    setEditingCard(card);
    setIsEditCardModalOpen(true);
  });

  useCardEvent("addCard", (columnId: Column["id"]) => {
    setActiveColumnId(columnId);
    setIsCreateCardModalOpen(true);
  });

  useCardEvent("closeCardModal", () => {
    setIsCreateCardModalOpen(false);
    setIsEditCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
  });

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
  };
}
