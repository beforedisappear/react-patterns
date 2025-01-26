import { API_BASE_URL } from "../../../../modules/trello/board/ui/facade.tsx";
import { CardsRepository } from "./cards-repository.tsx";

type CardDto = {
  id: string;
  columnId: string;
  title: string;
  description: string;
  order: number;
};

export const cardsRepository: CardsRepository = {
  getCards: async () => {
    const response = await fetch(API_BASE_URL + "/cards");
    const cards = await response.json();
    return cards;
  },
  createCard: async ({ columnId, title, description }): Promise<CardDto> => {
    const response = await fetch(API_BASE_URL + "/cards", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ columnId, title, description }),
    });
    const card = await response.json();
    return card;
  },
  updateCard: async ({ id, title, description, order }): Promise<CardDto> => {
    const response = await fetch(API_BASE_URL + `/cards/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, order }),
    });
    const card = await response.json();
    return card;
  },
  deleteCard: async (id) => {
    await fetch(API_BASE_URL + `/cards/${id}`, { method: "DELETE" });
  },
};
