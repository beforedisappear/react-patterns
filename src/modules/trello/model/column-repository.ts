import { Column } from "../domain";
import { API_BASE_URL } from "../ui/facade.tsx";

export interface ColumnRepository {
  getColumns(): Promise<Column[]>;
  createColumn(title: string, order: number): Promise<Column>;
  updateColumn(id: string, title: string, order: number): Promise<Column>;
  deleteColumn(id: string): Promise<void>;
}

export const columnRepository: ColumnRepository = {
  getColumns: async () => {
    const response = await fetch(`${API_BASE_URL}/columns`);
    return await response.json();
  },
  createColumn: async (title: string, order: number) => {
    const response = await fetch(`${API_BASE_URL}/columns`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, order }),
    });
    return await response.json();
  },
  updateColumn: async (id: string, title: string, order: number) => {
    const response = await fetch(`${API_BASE_URL}/columns/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, order }),
    });
    return await response.json();
  },
  deleteColumn: async (id: string) => {
    await fetch(`${API_BASE_URL}/columns/${id}`, { method: "DELETE" });
  },
};
