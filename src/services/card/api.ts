import { Card } from "./types.ts";
import { api } from "../../shared/api/api.ts";

const getCards = () => {
  return api.get<Card[]>("/cards");
};

type CreateCardBody = {
  id: string;
  columnId: string;
  title: string;
  description: string;
  order: number;
};

const createCard = (createCardBody: CreateCardBody) => {
  return api.post(`/cards`, createCardBody);
};

const deleteCard = (id: string) => {
  return api.delete(`/cards/${id}`);
};

const editCard = (cardId: string, editCardBody: Omit<Card, "id">) => {
  return api.patch(`/cards/${cardId}`, editCardBody);
};

export const cardApi = {
  getCards,
  createCard,
  deleteCard,
  editCard,
} as const;
