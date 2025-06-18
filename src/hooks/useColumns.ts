import { useState } from "react";
import { Column } from "../interfaces";
import { columnsApi } from "../modules/columnsApi";
import {
  CreateColumnPayload,
  DeleteColumnPayload,
  UpdateColumnPayload,
} from "../modules/columnsApi/columnsApi";

export const useColumns = (onDeleteColumn: (id: Column["id"]) => void) => {
  const [columns, setColumns] = useState<Column[]>([]);

  const fetchColumns = async () => {
    const columns = await columnsApi.fetchColumns();

    setColumns(columns);
  };

  const deleteColumn = async (id: DeleteColumnPayload["id"]) => {
    await columnsApi.deleteColumn({ id });
    setColumns((columns) => columns.filter((column) => column.id !== id));
    onDeleteColumn(id);
  };

  const updateColumn = async (columnInfo: UpdateColumnPayload) => {
    const { id, title, order } = columnInfo;
    const updatedColumn = await columnsApi.updateColumn({ id, title, order });

    setColumns((columns) =>
      columns.map((column) => (column.id === id ? updatedColumn : column)),
    );
  };

  const createColumn = async (columnInfo: CreateColumnPayload) => {
    const newColumn = await columnsApi.createColumn(columnInfo);
    setColumns((columns) => [...columns, newColumn]);
  };

  return { columns, fetchColumns, deleteColumn, updateColumn, createColumn };
};
