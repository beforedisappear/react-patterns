import { API_BASE_URL } from "../../../constants";
import { BoardApiContextType } from "../hooks/useBoardApi";

export const boardApi: BoardApiContextType = {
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

  createCard: async (card) => {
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
  updateCard: async (card) => {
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
  deleteCard: async (id) => {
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
};
