import { TCard } from '@/entities/board';

import { useState } from 'react';

export const useCardModal = () => {
  const [isCardModalOpen, setIsCardModalModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<TCard | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  return {
    isCardModalOpen,
    setActiveColumnId,
    setEditingCard,
    setIsCardModalModalOpen,
    editingCard,
    activeColumnId,
  };
};
