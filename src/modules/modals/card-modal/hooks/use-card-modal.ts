import { useState } from 'react';

export function useCardModal() {
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [cardTitle, setCardTitle] = useState('');
  const [cardDescription, setCardDescription] = useState('');
  const [cardColumnId, setCardColumnId] = useState<string>('');
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  const openAddCardModal = ({ columnId }: { columnId: string }) => {
    setCardTitle('');
    setCardDescription('');
    setActiveColumnId(columnId || '');
    setIsCardModalOpen(true);
  };
  const openEditCardModal = ({ card }: { card: Card }) => {
    setEditingCard(card);
    setCardTitle(card.title);
    setCardDescription(card.description);
    setCardColumnId(card.columnId ?? '');
    setIsCardModalOpen(true);
  };

  const closeCardModal = () => {
    setIsCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
    setCardTitle('');
    setCardDescription('');
    setCardColumnId('');
  };

  const isEdit = !!editingCard;
  const isOpenModalAdd = !editingCard && isCardModalOpen;
  const isOpenModalEdit = editingCard && isCardModalOpen;

  return {
    isOpenModalAdd,
    isOpenModalEdit,
    openAddCardModal,
    openEditCardModal,
    closeCardModal,
    isEdit,
    editingCard,
    cardTitle,
    setCardTitle,
    cardDescription,
    setCardDescription,
    cardColumnId,
    setCardColumnId,
    activeColumnId,
  };
}
