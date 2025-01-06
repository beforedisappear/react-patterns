import { ColumnsApi } from "../hooks/columnActionContext";

const API_BASE_URL = "http://localhost:3001";

export const columnsApi: ColumnsApi = {
  fetchColumns: async () => {
    const response = await fetch(`${API_BASE_URL}/columns`);
    if (!response.ok) {
      throw new Error("fetchColumns error");
    } else {
      return response.json();
    }
  },
  createColumn: async ({ id, title, order }) => {
    await fetch(`${API_BASE_URL}/columns`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        title,
        order,
      }),
    });
  },
  updateColumn: async (id: string, order: number, title?: string) => {
    const response = await fetch(`${API_BASE_URL}/columns/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, order }),
    });
    if (!response.ok) {
      throw new Error("updateColumn error");
    } else {
      return await response.json();
    }
  },
  deleteColumn: async (id: string) => {
    await fetch(`${API_BASE_URL}/columns/${id}`, { method: "DELETE" });
  },
};
