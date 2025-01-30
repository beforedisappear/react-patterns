import { ColumnsApi } from "../hooks/columns-api-context";
import { Column } from "../hooks/use-columns";

export const columnsApi: ColumnsApi = {
  fetchColumns: async () => {
    const response = await fetch("http://localhost:3001/columns");
    if (!response.ok) {
      throw new Error("Failed to fetch columns");
    }
    return await response.json();
  },
  createColumn: async (column: Column) => {
    const response = await fetch("http://localhost:3001/columns", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(column),
    });
    if (!response.ok) {
      throw new Error("Failed to create column");
    }
    return await response.json();
  },
  updateColumn: async (column: Column) => {
    const response = await fetch(`http://localhost:3001/columns/${column.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(column),
    });
    if (!response.ok) {
      throw new Error("Failed to update column");
    }
    return await response.json();
  },
  deleteColumn: async (id: string) => {
    const response = await fetch(`http://localhost:3001/columns/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error("Failed to delete column");
    }
  },
};

const generateColumns = (count: number): Column[] => {
  const columns: Column[] = [];
  for (let i = 0; i < count; i++) {
    columns.push({
      id: `Column-${i + 1}`,
      title: `Column-${i + 1}`,
      order: i,
    });
  }
  return columns;
};

export const mockColumnsApi: ColumnsApi = {
  fetchColumns: async () => generateColumns(4),
  createColumn: async () => {},
  updateColumn: async () => {},
  deleteColumn: async () => {},
};
