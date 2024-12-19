import { Column } from "../types";

export interface IColumnAPI {
  getColumns: () => Promise<Column[]>;
  createColumn: (column: Column) => Promise<Column>;
  updateColumn: (id: string, title?: string, order?: number) => Promise<Column>;
  updateAllColumn: (columns: Column[]) => Promise<Column[]>;
  deleteColumn: (id: string) => Promise<Column>;
}

const API_BASE_URL_COLUMNS = "http://localhost:3001/columns";

export const columnAPI: IColumnAPI = {
  getColumns: async () => {
    const response = await fetch(API_BASE_URL_COLUMNS);
    const data = await response.json();
    return data;
  },
  createColumn: async (column: Column) => {
    const res = await fetch(API_BASE_URL_COLUMNS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(column),
    });
    const newColumn = await res.json();
    return newColumn;
  },
  updateColumn: async (id: string, title?: string, order?: number) => {
    const res = await fetch(`${API_BASE_URL_COLUMNS}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, order }),
    });
    const updatedColumn = await res.json();
    return updatedColumn;
  },
  updateAllColumn: async (columns: Column[]) => {
    const res = await Promise.all(
      columns.map((col) =>
        fetch(`${API_BASE_URL_COLUMNS}/${col.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ order: col.order }),
        }),
      ),
    );
    const updatedColumns = await Promise.all(res.map((res) => res.json()));
    return updatedColumns;
  },
  deleteColumn: async (id: string) => {
    const res = await fetch(`${API_BASE_URL_COLUMNS}/${id}`, {
      method: "DELETE",
    });
    const deletedColumn = await res.json();
    return deletedColumn;
  },
};
