import { TCard } from '@/services/board';

import { useState } from 'react';

export const useEditCardModal = () => {
  const [isEditCardModalOpen, setIsEditCardModalModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<TCard | null>(null);

  const openEditCardModal = (card: TCard) => {
    setEditingCard(card);
    setIsEditCardModalModalOpen(true);
  };

  return {
    openEditCardModal,
    isEditCardModalOpen,
    editingCard,
    setIsEditCardModalModalOpen,
  };
};
