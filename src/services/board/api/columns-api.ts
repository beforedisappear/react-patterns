import { ColumnsApi } from "./columns-api-context";
import { Column } from "../../../features/board/types";

export const columnsApi: ColumnsApi = {
  fetchColumns: async () => {
    try {
      const response = await fetch("http://localhost:3001/columns");
      if (!response.ok) {
        throw new Error("Failed to fetch columns");
      }
      return await response.json();
    } catch (error) {
      console.error('Error "fetchColumns', error);
    }
  },
  createColumn: async (column: Column) => {
    try {
      const response = await fetch("http://localhost:3001/columns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(column),
      });
      if (!response.ok) {
        throw new Error("Failed to create column");
      }
    } catch (error) {
      console.error('Error "createColumn', error);
    }
  },
  updateColumn: async (column: Column) => {
    try {
      const response = await fetch(
        `http://localhost:3001/columns/${column.id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(column),
        },
      );
      if (!response.ok) {
        throw new Error("Failed to update column");
      }
    } catch (error) {
      console.error('Error "updateColumn', error);
    }
  },
  deleteColumn: async (id: string) => {
    try {
      const response = await fetch(`http://localhost:3001/columns/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Failed to delete column");
      }
    } catch (error) {
      console.error('Error "deleteColumn', error);
    }
  },
};

// Mock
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
