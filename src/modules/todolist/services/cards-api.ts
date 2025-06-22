import { API_BASE_URL } from "../../constants";
import { CardsApiContextData } from "../../hooks/cards-api-context";
import { Card } from "../../hooks/types";

export const cardsApi: CardsApiContextData = {
  fetchCards: async () => {
    const response = await fetch(`${API_BASE_URL}/cards`);

    if (!response.ok) {
      throw new Error("fetch cards failed");
    }
    const data = await response.json();

    return data;
  },
  createCard: async (card: Card) => {
    const response = await fetch(`${API_BASE_URL}/cards`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(card),
    });

    if (!response.ok) {
      throw new Error("create card failed");
    }
    const data = await response.json();

    return data;
  },
  deleteCard: async (cardId: string) => {
    const response = await fetch(`${API_BASE_URL}/cards/${cardId}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("delete card failed");
    }
  },
  updateCard: async (card: Card) => {
    const response = await fetch(`${API_BASE_URL}/cards/${card.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(card),
    });

    const updatedCard = await response.json();

    if (!response.ok) {
      throw new Error("update card failed");
    }

    return updatedCard;
  },
};
