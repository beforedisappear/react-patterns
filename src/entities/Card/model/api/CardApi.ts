import { CardsApi as CardsApiType } from "../provider/CardsApiContext";
import { Card } from "../types/Card";
import { API_BASE_URL } from "@/kernel/const";

export const CardsApi: CardsApiType = {
  fetchCards: async () => {
    const response = await fetch(`${API_BASE_URL}/cards`);

    if (!response.ok) {
      throw new Error("Failed to fetch cards");
    }

    return response.json();
  },
  updateCard: async (
    id,
    title,
    columnId,
    order,
    description,
    assigned,
  ): Promise<Card> => {
    const response = await fetch(`${API_BASE_URL}/cards/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, columnId, order, description, assigned }),
    });

    if (!response.ok) {
      throw new Error("Failed to update card");
    }

    return await response.json();
  },
  createCard: async (newCard) => {
    const response = await fetch(`${API_BASE_URL}/cards`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCard),
    });

    if (!response.ok) {
      throw new Error("Failed to create card");
    }

    return await response.json();
  },
  deleteCard: async (id) => {
    const response = await fetch(`${API_BASE_URL}/cards/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete card");
    }

    return response.json();
  },
};
