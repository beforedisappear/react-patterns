import { useState } from "react";
import type { Card } from "@/interfaces/board";

export const useCardModal = () => {
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  const onCloseAddCardModal = () => {
    setIsCardModalOpen(false);
    setActiveColumnId(null);
  };

  const onCloseEditCardModal = () => {
    setIsCardModalOpen(false);
    setEditingCard(null);
  };

  const onOpenAddCardModal = (columnId: string) => {
    setIsCardModalOpen(true);
    setActiveColumnId(columnId);
  };

  const onOpenEditCardModal = (card: Card) => {
    setIsCardModalOpen(true);
    setEditingCard(card);
  };

  return {
    isCardModalOpen,
    editingCard,
    activeColumnId,
    setIsCardModalOpen,
    setEditingCard,
    setActiveColumnId,
    onCloseAddCardModal,
    onCloseEditCardModal,
    onOpenAddCardModal,
    onOpenEditCardModal,
  };
};
