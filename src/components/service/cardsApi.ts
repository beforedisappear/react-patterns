import { CardsApi } from "../hooks/cardActionContext";

const API_BASE_URL = "http://localhost:3001";

export const cardsApi: CardsApi = {
  fetchCards: async () => {
    const response = await fetch(`${API_BASE_URL}/cards`);
    if (!response.ok) {
      throw new Error("updateCard error");
    } else {
      return response.json();
    }
  },
  createCard: async ({ id, columnId, title, description, order }) => {
    await fetch(`${API_BASE_URL}/cards`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        columnId,
        title,
        description,
        order,
      }),
    });
  },
  updateCard: async (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => {
    const response = await fetch(`${API_BASE_URL}/cards/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, columnId, order }),
    });
    if (!response.ok) {
      throw new Error("updateCard error");
    } else {
      return await response.json();
    }
  },
  deleteCard: async (id: string) => {
    await fetch(`${API_BASE_URL}/cards/${id}`, { method: "DELETE" });
  },
};
