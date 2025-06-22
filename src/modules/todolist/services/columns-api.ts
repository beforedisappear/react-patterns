import { API_BASE_URL } from "../../constants";
import { ColumnsApiContextData } from "../../hooks/columns-api-context";
import { Column } from "../../hooks/types";

export const columnsApi: ColumnsApiContextData = {
  fetchColumns: async () => {
    const response = await fetch(`${API_BASE_URL}/columns`);

    if (!response.ok) {
      throw new Error("failed fetch columns");
    }
    const data = await response.json();
    return data;
  },
  addColumn: async (column: Column) => {
    const repsonse = await fetch(`${API_BASE_URL}/columns`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(column),
    });
    if (!repsonse.ok) {
      throw new Error("failed fetch columns");
    }
  },
  deleteColumn: async (columnId: string) => {
    const response = await fetch(`${API_BASE_URL}/columns/${columnId}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error("failed fetch columns");
    }
  },
  updateColumn: async (column: Column) => {
    const response = await fetch(`${API_BASE_URL}/columns/${column.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: column.title, order: column.order }),
    });

    if (!response.ok) {
      throw new Error("failed fetch columns");
    }

    const updatedColumn: Column = await response.json();

    return updatedColumn;
  },
};
