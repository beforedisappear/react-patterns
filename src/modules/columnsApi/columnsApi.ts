import { Column } from "../../interfaces";
import { API_BASE_URL } from "../../shared/constants";

export type DeleteColumnPayload = { id: Column["id"] };
export type UpdateColumnPayload = Partial<Pick<Column, "title" | "order">> & {
  id: Column["id"];
};
export type CreateColumnPayload = Pick<Column, "title" | "order">;

export const columnsApi = {
  fetchColumns: async () => {
    const response = await fetch(`${API_BASE_URL}/columns`);
    return await response.json();
  },
  deleteColumn: async ({ id }: DeleteColumnPayload) => {
    return await fetch(`${API_BASE_URL}/columns/${id}`, { method: "DELETE" });
  },
  updateColumn: async (columnInfo: UpdateColumnPayload) => {
    const { title, order, id } = columnInfo;
    const response = await fetch(`${API_BASE_URL}/columns/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, order }),
    });
    return await response.json();
  },
  createColumn: async (columnInfo: CreateColumnPayload) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title: columnInfo.title,
      order: columnInfo.order,
    };

    await fetch(`${API_BASE_URL}/columns`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newColumn),
    });

    return newColumn;
  },
};
