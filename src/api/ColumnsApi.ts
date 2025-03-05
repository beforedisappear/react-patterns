import { API_BASE_URL } from "../App";
import { ColumnsApi as ColumnsApiType } from "../context/ColumnsApiContext";

export const ColumnsApi: ColumnsApiType = {
  fetchColumns: async () => {
    const response = await fetch(`${API_BASE_URL}/columns`);

    if (!response.ok) {
      throw new Error("Failed to fetch column");
    }

    return response.json();
  },
  updateColumn: async (id, title, order) => {
    const response = await fetch(`${API_BASE_URL}/columns/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, order }),
    });

    if (!response.ok) {
      throw new Error("Failed to update column");
    }

    return await response.json();
  },
  createColumn: async (newColumn) => {
    const response = await fetch(`${API_BASE_URL}/columns`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newColumn),
    });

    if (!response.ok) {
      throw new Error("Failed to create column");
    }
  },
  deleteColumn: async (id) => {
    const response = await fetch(`${API_BASE_URL}/columns/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete column");
    }

    return response.json();
  },
};
