import { API_BASE_URL } from "../App";
import { CardsApi } from "../hooks/cards-api-context";
import { Card } from "../hooks/use-cards";

export const cardsApi: CardsApi = {
  fetchCards: async () => {
    const response = await fetch(`${API_BASE_URL}/cards`);
    const data = await response.json();
    return data;
  },

  createCard: async (newCard: Card) => {
    await fetch(`${API_BASE_URL}/cards`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCard),
    });
  },

  updateCard: async (card: Card) => {
    const { id, ...rest } = card;
    const response = await fetch(`${API_BASE_URL}/cards/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(rest),
    });
    const updatedCard = await response.json();
    return updatedCard;
  },

  deleteCard: async (id: string) => {
    await fetch(`${API_BASE_URL}/cards/${id}`, { method: "DELETE" });
  },
};
