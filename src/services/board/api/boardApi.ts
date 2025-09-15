import { API_BASE_URL } from "@/shared/constants";
import { Card, Column } from "@/kernel/board";

export const boardApi = {
  getColumns: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/columns`);
      if (!response.ok) {
        throw new Error("Failed to fetch columns");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching columns:", error);
      return [];
    }
  },

  getCards: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/cards`);

      if (!response.ok) {
        throw new Error("Failed to fetch cards");
      }

      const data = await response.json();

      return data;
    } catch (error) {
      console.error("Error fetching cards:", error);
      return [];
    }
  },

  createCard: async (card: Card) => {
    try {
      const response = await fetch(`${API_BASE_URL}/cards`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(card),
      });

      if (!response.ok) {
        throw new Error("Failed to create card");
      }

      const data = await response.json();

      return data;
    } catch (error) {
      console.error("Error creating card:", error);
      throw error;
    }
  },

  updateCard: async (card: Card) => {
    try {
      const response = await fetch(`${API_BASE_URL}/cards/${card.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(card),
      });

      if (!response.ok) {
        throw new Error("Failed to update card");
      }

      const data = await response.json();

      return data;
    } catch (error) {
      console.error("Error updating card:", error);
      throw error;
    }
  },

  deleteCard: async (id: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/cards/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete card");
      }

      const data = await response.json();

      return data;
    } catch (error) {
      console.error("Error deleting card:", error);
      throw error;
    }
  },

  createColumn: async (column: Column) => {
    try {
      const response = await fetch(`${API_BASE_URL}/columns`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(column),
      });

      if (!response.ok) {
        throw new Error("Failed to create column");
      }

      const data = await response.json();

      return data;
    } catch (error) {
      console.error("Error creating column:", error);
      throw error;
    }
  },

  updateColumn: async (column: Column) => {
    try {
      const response = await fetch(`${API_BASE_URL}/columns/${column.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order: column.order, title: column.title }),
      });

      if (!response.ok) {
        throw new Error("Failed to update column");
      }

      const data = await response.json();

      return data;
    } catch (error) {
      console.error("Error updating column:", error);
      throw error;
    }
  },

  deleteColumn: async (id: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/columns/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete column");
      }

      const data = await response.json();

      return data;
    } catch (error) {
      console.error("Error deleting column:", error);
      throw error;
    }
  },
};
