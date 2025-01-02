import { TCard } from '@/entities/board';

import { useState } from 'react';

export const useCardModal = () => {
  const [isCardModalOpen, setIsCardModalModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<TCard | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  const openCreateCardModal = (colId: string) => {
    setActiveColumnId(colId);
    setEditingCard(null);
    setIsCardModalModalOpen(true);
  };

  const openEditCardModal = (card: TCard) => {
    setEditingCard(card);
    setIsCardModalModalOpen(true);
  };

  return {
    isCardModalOpen,
    setActiveColumnId,
    setEditingCard,
    setIsCardModalModalOpen,
    editingCard,
    activeColumnId,
    openCreateCardModal,
    openEditCardModal,
  };
};
