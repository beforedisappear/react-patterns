import { useState } from 'react';
import { Card } from '../model/types';

export const useCardModal = ({
  updateCard,
  createCard,
}: {
  createCard?: (
    columnId: string,
    cardTitle: string,
    cardDescription: string
  ) => void;
  updateCard?: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number
  ) => void;
}) => {
  const [cardTitle, setCardTitle] = useState('');
  const [cardDescription, setCardDescription] = useState('');
  const [cardColumnId, setCardColumnId] = useState<string | null>('');
  const [isCardModalOpen, setIsModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  const handleCardModalOpenChange = (open: boolean) => {
    setIsModalOpen(open);
    if (!open) {
      setCardTitle('');
      setCardDescription('');
      setCardColumnId('');
      setEditingCard(null);
    }
  };

  const handleSubmit = ({
    cardDescription,
    cardTitle,
    cardColumnId,
  }: {
    cardDescription: string;
    cardTitle: string;
    cardColumnId: string | null;
  }) => {
    const columnId = editingCard ? cardColumnId : activeColumnId;
    if (editingCard) {
      updateCard?.(
        editingCard.id,
        cardTitle,
        cardDescription,
        columnId === '' ? null : columnId,
        editingCard.order
      );
    } else {
      if (!columnId) {
        return;
      }
      createCard?.(columnId, cardTitle, cardDescription);
    }
    setCardColumnId('');
    setCardDescription('');
    setCardTitle('');
    setIsModalOpen(false);
    setEditingCard(null);
  };

  const handleEditCard = (card: Card) => {
    setEditingCard(card);
    setCardTitle(card.title);
    setCardDescription(card.description);
    setCardColumnId(card.columnId);
  };

  return {
    cardTitle,
    cardDescription,
    cardColumnId,
    isCardModalOpen,
    editingCard,
    handleCardModalOpenChange,
    handleSubmit,
    setActiveColumnId,
    setCardColumnId,
    setCardDescription,
    setCardTitle,
    setEditingCard: handleEditCard,
  };
};
