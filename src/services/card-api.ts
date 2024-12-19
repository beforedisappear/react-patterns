import { Card } from "../types";

export interface ICardAPI {
  getCards: () => Promise<Card[]>;
  createCard: (card: Card) => Promise<Card>;
  updateCard: (card: Card) => Promise<Card>;
  deleteCard: (id: string) => Promise<Card>;
}

const API_BASE_URL_CARDS = "http://localhost:3001/cards";

export const cardAPI: ICardAPI = {
  getCards: async () => {
    const res = await fetch(API_BASE_URL_CARDS);
    const cards = await res.json();
    return cards;
  },
  createCard: async (newCard: Card) => {
    const res = await fetch(API_BASE_URL_CARDS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCard),
    });
    const card = await res.json();
    return card;
  },
  updateCard: async (card: Card) => {
    const response = await fetch(`${API_BASE_URL_CARDS}/${card.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(card),
    });
    const updatedCard = await response.json();
    console.log('updatedCard', updatedCard);
    return updatedCard;
  },
  deleteCard: async (id: string) => {
    const res = await fetch(`${API_BASE_URL_CARDS}/${id}`, {
      method: "DELETE",
    });
    const deletedCard = await res.json();
    return deletedCard;
  },
};
