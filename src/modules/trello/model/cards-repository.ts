import { Card } from "../domain";
import { API_BASE_URL } from "../ui/facade.tsx";

export interface CardsRepository {
  getCards(): Promise<Card[]>;
  createCard(
    columnId: string,
    title: string,
    description: string,
  ): Promise<Card>;
  updateCard(id: string, title: string, description: string): Promise<Card>;
  deleteCard(id: string): Promise<void>;
}

export const cardsRepository: CardsRepository = {
  getCards: async () => {
    const response = await fetch(API_BASE_URL + "/cards");
    const cards = await response.json();
    return cards;
  },
  createCard: async (columnId, title, description) => {
    const response = await fetch(API_BASE_URL + "/cards", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ columnId, title, description }),
    });
    const card = await response.json();
    return card;
  },
  updateCard: async (id, title, description) => {
    const response = await fetch(API_BASE_URL + `/cards/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    });
    const card = await response.json();
    return card;
  },
  deleteCard: async (id) => {
    await fetch(API_BASE_URL + `/cards/${id}`, { method: "DELETE" });
  },
};
