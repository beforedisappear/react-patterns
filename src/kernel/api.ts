import { apiClient } from "@/shared/api/client.ts";

type Card = {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
};

type Column = {
  id: string;
  title: string;
  order: number;
};

export const getApiColumns = (): Promise<Column[]> => apiClient.get(`/columns`);

export const getApiCards = (): Promise<Card[]> => apiClient.get(`/cards`);

export const postApiCards = async (createColumnDto: {
  id: string;
  title: string;
  order: number;
}): Promise<void> => {
  await apiClient.post(`/columns`, createColumnDto);
};

export const patchApiColumn = (
  columnId: string,
  updateColumnDto: { title?: string; order: number },
): Promise<Column> => {
  return apiClient.patch(`/columns/${columnId}`, updateColumnDto);
};

export const deleteApiColumn = async (columnId: string): Promise<void> => {
  await apiClient.delete(`/columns/${columnId}`);
};

export const postApiCard = async (createCardDto: {
  id: string;
  columnId: string;
  title: string;
  description: string;
  order: number;
}): Promise<void> => {
  await apiClient.post(`/cards`, createCardDto);
};

export const patchApiCard = async (
  cardId: string,
  updateCardDto: {
    title: string;
    description: string;
    columnId: string | null;
    order: number;
  },
): Promise<Card> => {
  return apiClient.patch(`/cards/${cardId}`, updateCardDto);
};

export const deleteApiCard = async (cardId: string): Promise<void> => {
  await apiClient.delete(`/cards/${cardId}`);
};
