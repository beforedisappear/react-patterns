import { $api } from '@/shared/api';

import { Card, Column } from './types';

export class BoardService {
  static async createCard(card: Card) {
    const response = await $api.post<Card>(`cards`, {
      ...card,
    });

    return response.data;
  }

  static async updateCard(card: Card) {
    const response = await $api.patch<Card>(`cards/${card.id}`, { ...card });
    return response.data;
  }

  static async deleteCard(id: string) {
    const response = await $api.delete(`cards/${id}`);
    return response.data;
  }

  static async getCards() {
    const response = await $api.get<Card[]>('cards');
    return response.data;
  }

  static async createColumn(c: Column) {
    const response = await $api.post<Column>('columns', { ...c });
    return response.data;
  }

  static async updateColumn(c: Column) {
    const response = await $api.patch<Column>(`columns/${c.id}`, { ...c });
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
