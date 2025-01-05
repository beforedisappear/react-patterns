import { Card } from "./model/types.ts";
import { api } from "../../shared/api/api";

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

type EditCardBody = {
  title: string;
  description: string;
  columnId: string | null;
  order: number;
};

const editCard = (cardId: string, editCardBody: EditCardBody) => {
  return api.patch(`/cards/${cardId}`, editCardBody);
};

export const cardApi = {
  getCards,
  createCard,
  deleteCard,
  editCard,
} as const;
