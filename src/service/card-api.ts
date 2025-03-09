import { API_BASE_URL } from '../config/api';

export const cardApi = {
  getCards: async () => {
    const response = await fetch(`${API_BASE_URL}/cards`);
    if (!response.ok) {
      throw new Error('Response of "getCards" was not ok');
    }
    const data = await response.json();
    return data as Card[];
  },
  createCard: async (columnId: string, title: string, description: string) => {
    const cards = await cardApi.getCards();
    const newCard = {
      id: crypto.randomUUID(),
      columnId,
      title,
      description,
      order: cards.filter(card => card.columnId === columnId).length,
    };

    const response = await fetch(`${API_BASE_URL}/cards`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newCard),
    });
    if (!response.ok) {
      throw new Error('Response of "createCard" was not ok');
    }
    const createdCard = await response.json();
    return createdCard as Card;
  },
  updateCard: async (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => {
    const response = await fetch(`${API_BASE_URL}/cards/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description, columnId, order }),
    });
    if (!response.ok) {
      throw new Error('Response of "updateCard" was not ok');
    }
    const updatedCard = await response.json();
    return updatedCard as Card;
  },
  deleteCard: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/cards/${id}`, { method: 'DELETE' });
    if (!response.ok) {
      throw new Error('Response of "deleteCard" was not ok');
    }
    const deletedCard = await response.json();
    return deletedCard as Card;
  },
};

export type CardApiType = typeof cardApi;
