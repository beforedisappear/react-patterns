import { useState } from "react";
import { Card } from "../domain.ts";

export const useCardFormModal = () => {
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  const handleEditCardModalOpen = (card: Card) => () => {
    setEditingCard(card);
    setIsCardModalOpen(true);
  };

  const handleAddCardModalOpen = (columnId: string) => () => {
    setActiveColumnId(columnId);
    setIsCardModalOpen(true);
  };

  const onClose = () => {
    setIsCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
  };

  return {
    isCardModalOpen,
    editingCard,
    activeColumnId,
    onClose,
    handleEditCardModalOpen,
    handleAddCardModalOpen,
  };
};
