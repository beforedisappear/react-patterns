import { useEffect, useState } from "react";
import { TodoApi } from "../../../shared/api/todo-api.ts";
import { DialogContextProps } from "../../../shared/lib/dialog/model/types.ts";

export interface Column {
  id: string;
  title: string;
  order: number;
}

export function useColumn(props: DialogContextProps) {
  const [columns, setColumns] = useState<Column[]>([]);

  useEffect(() => {
    fetchColumns();
  }, []);

  const handleUpdateColumn = async (column: Column) => {
    const data = await props.openDialog({
      itemLabel: "column",
      mode: "Update",
      initialData: { name: column.title },
    });
    updateColumn({ ...column, title: data.name });
  };

  const handleAddColumn = async () => {
    const data = await props.openDialog({
      itemLabel: "column",
      mode: "Create",
      initialData: { name: "" },
    });
    createColumn(data.name);
  };

  const fetchColumns = async () => {
    const data = await TodoApi.fetchColumns();
    setColumns(data);
  };

  const createColumn = (title: string) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order: columns.length,
    };
    TodoApi.createColumn(newColumn).then(() => {
      setColumns([...columns, newColumn]);
    });
  };

  const updateColumn = (column: Column) => {
    const { id, ...rest } = column;
    TodoApi.updateColumn(id, rest).then((updatedColumn) => {
      setColumns(columns.map((col) => (col.id === id ? updatedColumn : col)));
    });
  };

  const deleteColumn = async (id: string) => {
    TodoApi.deleteColumn(id).then((res) => {
      setColumns(columns.filter((col) => col.id !== id));
      return res;
    });
  };

  return {
    columns,
    deleteColumn,
    handleAddColumn,
    handleUpdateColumn,
    setColumns,
  };
}
