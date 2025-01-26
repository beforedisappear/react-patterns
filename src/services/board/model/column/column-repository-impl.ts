import { API_BASE_URL } from "../../../../modules/trello/board/ui/facade.tsx";
import { ColumnRepository } from "./column-repository.tsx";
import { ColumnId } from "../../domain";

export const columnRepository: ColumnRepository = {
  getColumns: async () => {
    const response = await fetch(`${API_BASE_URL}/columns`);
    return await response.json();
  },
  createColumn: async ({ order, title }) => {
    const response = await fetch(`${API_BASE_URL}/columns`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, order }),
    });
    return await response.json();
  },
  updateColumn: async ({
    id,
    title,
    order,
  }: {
    id: ColumnId;
    title: string;
    order?: number;
  }) => {
    const response = await fetch(`${API_BASE_URL}/columns/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, order }),
    });
    return await response.json();
  },
  deleteColumn: async (id: ColumnId) => {
    await fetch(`${API_BASE_URL}/columns/${id}`, { method: "DELETE" });
  },
};
