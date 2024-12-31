import { useEffect, useState } from 'react';
import { Card } from '../model/types';
import { BoardService } from '../model/board.service';

export const useCards = () => {
  const [cards, setCards] = useState<Card[]>([]);

  const createCard = async (
    columnId: string,
    title: string,
    description: string
  ) => {
    const newCard = {
      id: crypto.randomUUID(),
      columnId,
      title,
      description,
      order: cards.filter((card) => card.columnId === columnId).length,
    };

    await BoardService.createCard(newCard);

    setCards([...cards, newCard]);
  };

  const updateCard = async (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number
  ) => {
    const updatedCard = await BoardService.updateCard({
      id,
      title,
      description,
      columnId,
      order,
    });
    setCards(cards.map((card) => (card.id === id ? updatedCard : card)));
  };

  const deleteCard = async (id: string) => {
    await BoardService.deleteCard(id);
    setCards(cards.filter((card) => card.id !== id));
  };

  useEffect(() => {
    BoardService.getCards().then((res) => {
      setCards(res);
    });
  }, []);

  return {
    cards,
    setCards,
    createCard,
    updateCard,
    deleteCard,
  };
};
