import { useState } from "react";
import { Card } from "../../../hooks/use-cards";

export const useModal = () => {
  const [openedModalId, setOpenedModalId] = useState<null | "edit" | "add">(
    null,
  );
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  const [editingCard, setEditingCard] = useState<Card | null>(null);

  const editCardClick = (card: Card) => {
    setEditingCard(card);
    setOpenedModalId("edit");
  };

  const addCardClick = (columnId: string) => {
    setActiveColumnId(columnId);
    setOpenedModalId("add");
  };

  const closeCardModal = () => {
    setOpenedModalId(null);
    setEditingCard(null);
    setActiveColumnId(null);
  };

  return {
    editingCard,
    addCardClick,
    editCardClick,
    closeCardModal,
    openedModalCardId: openedModalId,
    activeColumnId,
  };
};
