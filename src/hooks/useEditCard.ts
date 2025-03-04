import { useState } from 'react';

export function useEditCard() {
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [cardTitle, setCardTitle] = useState('');
  const [cardDescription, setCardDescription] = useState('');
  const [cardColumnId, setCardColumnId] = useState<string>('');
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  const openCardModal = ({ card, columnId }: { card?: Card; columnId?: string }) => {
    if (card) {
      setEditingCard(card);
      setCardTitle(card.title);
      setCardDescription(card.description);
      setCardColumnId(card.columnId ?? '');
    }
    if (columnId) {
      setCardTitle('');
      setCardDescription('');
      console.log('columnId', columnId);
      setActiveColumnId(columnId || '');
    }
    setIsCardModalOpen(true);
  };

  const closeCardModal = ({ clearAll }: { clearAll?: boolean }) => {
    setIsCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
    if (clearAll) {
      setCardTitle('');
      setCardDescription('');
      setCardColumnId('');
    }
  };

  return {
    isCardModalOpen,
    openCardModal,
    closeCardModal,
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
