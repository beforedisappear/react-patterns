import { CardsApi } from "../hooks/cards-api-context";
import { Card } from "../hooks/use-cards";

const CARDS_URL = "http://localhost:3001/cards";

export const cardsApi: CardsApi = {
  fetchCards: async () => {
    try {
      const response = await fetch(CARDS_URL);
      if (response.ok) {
        return await response.json();
      }
    } catch (error) {
      console.error('Error "fetchCards', error);
    }
  },

  createCard: async ({ columnId, title, description }) => {
    try {
      const response = await fetch(CARDS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ columnId, title, description }),
      });
      if (response.ok) {
        return await response.json();
      }
    } catch (error) {
      console.error('Error "createCard', error);
    }
  },

  updateCard: async ({ id, title, description, columnId, order }) => {
    try {
      const response = await fetch(`${CARDS_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, columnId, order }),
      });
      if (response.ok) {
        return await response.json();
      }
    } catch (error) {
      console.error('Error "updateCard', error);
    }
  },

  deleteCard: async (id) => {
    try {
      const response = await fetch(`${CARDS_URL}/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        return await response.json();
      }
    } catch (error) {
      console.error('Error "deleteCard', error);
    }
  },
};

const generateCardsInColumn = (columnId: string, count: number): Card[] => {
  const cards: Card[] = [];
  for (let i = 0; i < count; i++) {
    cards.push({
      id: crypto.randomUUID(),
      title: `Card ${i + 1}`,
      description: `Description for card ${i + 1}`,
      columnId,
      order: i,
    });
  }
  return cards;
};

export const mockCardsApi: CardsApi = {
  fetchCards: async () => [
    ...generateCardsInColumn("Column-1", 4),
    ...generateCardsInColumn("Column-2", 2),
    ...generateCardsInColumn("Column-3", 3),
    ...generateCardsInColumn("Column-4", 1),
  ],
  createCard: async () => {},
  updateCard: async () => {},
  deleteCard: async () => {},
};
