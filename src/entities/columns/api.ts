import { api } from "../../shared/api/api.ts";
import { Column } from "./types.ts";

const getColumns = () => {
  return api.get<Column[]>("/columns");
};

const deleteColumn = (id: string) => {
  return api.delete(`/columns/${id}`);
};

const createColumn = (column: Column) => {
  return api.post("/columns", column);
};

const editColumn = (column: Column) => {
  return api.patch(`columns/${column.id}`, column);
};

export const columnsApi = {
  getColumns,
  deleteColumn,
  createColumn,
  editColumn,
} as const;
