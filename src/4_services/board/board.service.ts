import { TCard, TColumn } from '@/kernel/board';

import { $api } from '@/shared/api';

export class BoardService {
  static async createCard(card: TCard) {
    const response = await $api.post<TCard>(`cards`, {
      ...card,
    });

    return response.data;
  }

  static async updateCard(card: TCard) {
    const response = await $api.patch<TCard>(`cards/${card.id}`, {
      ...card,
    });
    return response.data;
  }

  static async deleteCard(id: string) {
    const response = await $api.delete(`cards/${id}`);
    return response.data;
  }

  static async getCards() {
    const response = await $api.get<TCard[]>('cards');
    return response.data;
  }

  static async createColumn(c: TColumn) {
    const response = await $api.post<TColumn>('columns', { ...c });
    return response.data;
  }

  static async updateColumn(c: TColumn) {
    const response = await $api.patch<TColumn>(`columns/${c.id}`, {
      ...c,
    });
    return response.data;
  }

  static async getColumns() {
    const response = await $api.get('columns');
    return response.data;
  }

  static async deleteColumn(id: string) {
    const response = await $api.delete(`columns/${id}`);
    return response.data;
  }
}
