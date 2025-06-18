import { Card } from "../../interfaces";
import { API_BASE_URL } from "../../shared/constants";

export type CreateCardPayload = Omit<Card, "id">;
export type UpdateCardPayload = Partial<Omit<Card, "id">> & { id: Card["id"] };
export type DeleteCardPayload = { id: Card["id"] };

export const cardsApi = {
  createCard: async (cardInfo: CreateCardPayload) => {
    const newCard = {
      id: crypto.randomUUID(),
      ...cardInfo,
    };

    await fetch(`${API_BASE_URL}/cards`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCard),
    });

    return newCard as Card;
  },
  updateCard: async (card: UpdateCardPayload) => {
    const { id, title, description, columnId, order } = card;

    const response = await fetch(`${API_BASE_URL}/cards/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, columnId, order }),
    });

    return await response.json();
  },
  deleteCard: async (id: DeleteCardPayload["id"]) => {
    return await fetch(`${API_BASE_URL}/cards/${id}`, { method: "DELETE" });
  },
  getCards: async () => {
    const response = await fetch(`${API_BASE_URL}/cards`);

    return await response.json();
  },
};
