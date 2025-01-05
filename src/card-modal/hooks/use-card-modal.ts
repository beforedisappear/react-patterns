import { useState } from "react";
import { Card } from "../../hooks/use-cards";

export function useCardModal() {
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const editCard = (card: Card) => {
    setEditingCard(card);
    openModal();
  };

  const openCardModal = (columnId: string) => {
    setActiveColumnId(columnId);
    openModal();
  };

  const closeCardModal = () => {
    closeModal();
    setEditingCard(null);
    setActiveColumnId(null);
  };

  return {
    editingCard,
    activeColumnId,
    isCardModalOpen: isModalOpen,
    openCardModal,
    editCard,
    closeCardModal,
  };
}
