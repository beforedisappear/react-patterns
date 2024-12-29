import { apiClient } from "@/shared/api/client.ts";

type Card = {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
  userId?: string | null;
};

type Column = {
  id: string;
  title: string;
  order: number;
};

const COLUMNS_ENDPOINT = "/columns";

const CARDS_ENDPOINT = "/cards";

export const getApiColumns = (): Promise<Column[]> =>
  apiClient.get(COLUMNS_ENDPOINT);

export const postApiColumn = async (createColumnDto: {
  id: string;
  title: string;
  order: number;
}): Promise<void> => {
  await apiClient.post(COLUMNS_ENDPOINT, createColumnDto);
};

export const patchApiColumn = (
  columnId: string,
  updateColumnDto: { title?: string; order: number },
): Promise<Column> => {
  return apiClient.patch(`${COLUMNS_ENDPOINT}/${columnId}`, updateColumnDto);
};

export const deleteApiColumn = async (columnId: string): Promise<void> => {
  await apiClient.delete(`${COLUMNS_ENDPOINT}/${columnId}`);
};

export const getApiCards = (): Promise<Card[]> => apiClient.get(CARDS_ENDPOINT);

export const postApiCard = async (createCardDto: {
  id: string;
  columnId: string;
  title: string;
  description: string;
  order: number;
}): Promise<void> => {
  await apiClient.post(CARDS_ENDPOINT, createCardDto);
};

export const patchApiCard = async (
  cardId: string,
  updateCardDto: {
    title: string;
    description: string;
    columnId: string | null;
    order: number;
    userId: string | null;
  },
): Promise<Card> => {
  return apiClient.patch(`${CARDS_ENDPOINT}/${cardId}`, updateCardDto);
};

export const deleteApiCard = async (cardId: string): Promise<void> => {
  await apiClient.delete(`${CARDS_ENDPOINT}/${cardId}`);
};
