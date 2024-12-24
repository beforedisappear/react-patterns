import { useEffect, useState } from 'react';
import { API_BASE_URL, Card } from '../App';

export function useCards() {
  const [cards, setCards] = useState<Card[]>([]);

  const fetchCards = async () => {
    const response = await fetch(`${API_BASE_URL}/cards`);
    const data = await response.json();
    setCards(data);
  };

  const createCard = async (
    columnId: string,
    title: string,
    description: string
  ) => {
    const response = await fetch(`${API_BASE_URL}/cards`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: crypto.randomUUID(),
        columnId,
        title,
        description,
        order: cards.filter((card) => card.columnId === columnId).length,
      }),
    });

    if (response.ok) {
      fetchCards();
    }
  };

  const updateCard = async (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number
  ) => {
    const response = await fetch(`${API_BASE_URL}/cards/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description, columnId, order }),
    });

    if (response.ok) {
      fetchCards();
    }
  };

  const deleteCard = async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/cards/${id}`, {
      method: 'DELETE',
    });

    if (response.ok) {
      fetchCards();
    }
  };

  useEffect(() => {
    fetchCards();
  }, []);

  return {
    cards: {
      cards,
      setCards,
    },
    fetchCards,
    createCard,
    updateCard,
    deleteCard,
  };
}
