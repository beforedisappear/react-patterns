const API_BASE_URL = "http://localhost:3001";

export interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

export class TodoApi {
  static async fetchColumns() {
    const response = await fetch(`${API_BASE_URL}/columns`);
    return await response.json();
  }

  static async fetchCards() {
    const response = await fetch(`${API_BASE_URL}/cards`);
    return await response.json();
  }

  static async createColumn(newColumn: {
    id: string;
    title: string;
    order: number;
  }) {
    return await fetch(`${API_BASE_URL}/columns`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newColumn),
    });
  }

  static async updateColumn(
    id: string,
    columnData: { order: number; title?: string },
  ) {
    const response = await fetch(`${API_BASE_URL}/columns/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(columnData),
    });
    return await response.json();
  }

  static async deleteColumn(id: string) {
    return await fetch(`${API_BASE_URL}/columns/${id}`, { method: "DELETE" });
  }

  static async createCard(data: Card) {
    return await fetch(`${API_BASE_URL}/cards`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  }

  static async updateCard(data: Card) {
    const response = await fetch(`${API_BASE_URL}/cards/${data.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: data.title,
        description: data.description,
        columnId: data.columnId,
        order: data.order,
      }),
    });
    return await response.json();
  }

  static async deleteCard(id: string) {
    return await fetch(`${API_BASE_URL}/cards/${id}`, { method: "DELETE" });
  }
}
