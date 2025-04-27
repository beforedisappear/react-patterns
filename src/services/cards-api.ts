import { CardsApi } from "../hooks/cards-api-context";
import { API_BASE_URL } from "../shared/consts";
import { Card } from "../shared/types";

export const cardsApi: CardsApi = {
  fetchCards: () => {
    return fetch(`${API_BASE_URL}/cards`).then((response) => response.json());
  },
  createCard: (newCard: Card) => {
    return fetch(`${API_BASE_URL}/cards`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCard),
    });
  },
  updateCard: ({ id, title, order, description, columnId, assign }: Card) => {
    return fetch(`${API_BASE_URL}/cards/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, columnId, order, assign }),
    }).then((response) => response.json());
  },
  deleteCard: (id: Card["id"]) => {
    return fetch(`${API_BASE_URL}/cards/${id}`, { method: "DELETE" });
  },
};
