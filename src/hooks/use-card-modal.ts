import { useState } from 'react';
import { Card } from '../App';

export function useCardModal() {
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<Card | null>(null);

  const clearEditingCard = () => setEditingCard(null);

  const onChangeEditingCard = (card: Card) => setEditingCard(card);

  const onCloseCardModal = () => setIsCardModalOpen(false);

  const onOpenCardModal = () => setIsCardModalOpen(true);

  return {
    isCardModalOpen,
    editingCard,
    onOpenCardModal,
    onCloseCardModal,
    clearEditingCard,
    onChangeEditingCard,
  };
}
