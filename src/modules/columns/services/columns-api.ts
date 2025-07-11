import { ColumnsApi } from "../hooks/columns-api-context";
import { API_BASE_URL } from "@/shared";

import type { Column } from "@/interfaces/column-modal-events";

export const columnsApi: ColumnsApi = {
  fetchColumns: () => {
    return fetch(`${API_BASE_URL}/columns`).then((response) => response.json());
  },
  createColumn: (newColumn: Column) => {
    return fetch(`${API_BASE_URL}/columns`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newColumn),
    });
  },
  updateColumn: ({ id, title, order }: Column) => {
    return fetch(`${API_BASE_URL}/columns/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, order }),
    }).then((response) => response.json());
  },
  deleteColumn: (id: Column["id"]) => {
    fetch(`${API_BASE_URL}/columns/${id}`, { method: "DELETE" });
  },
};
