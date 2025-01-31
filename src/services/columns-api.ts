import { API_BASE_URL } from "../App";
import { ColumnsApi } from "../hooks/columns-api-context";
import { Column } from "../hooks/use-columns";

export const columnsApi: ColumnsApi = {
  fetchColumns: async () => {
    const response = await fetch(`${API_BASE_URL}/columns`);
    const data = await response.json();
    return data;
  },
  createColumn: async (newColumn: Column) => {
    await fetch(`${API_BASE_URL}/columns`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newColumn),
    });
  },
  updateColumn: async (id: string, title: string, order: number) => {
    await fetch(`${API_BASE_URL}/columns/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, order }),
    });
  },
  deleteColumn: async (id: string) => {
    await fetch(`${API_BASE_URL}/columns/${id}`, { method: "DELETE" });
  },
  moveColumn: async (id: Column["id"], order: Column["order"]) => {
    await fetch(`${API_BASE_URL}/columns/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order }),
    });
  },
};
