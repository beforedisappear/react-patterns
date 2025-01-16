import { useState } from "react";
import { Column, InitColumn } from "../types";

const initColumn: InitColumn = {
  title: "",
};

export function useColumnForm({
  editingColumn,
  onUpdate,
  onCreate,
  onClose,
}: {
  editingColumn: Column | null;
  onUpdate: (column: Column) => Promise<void>;
  onCreate: (title: string) => Promise<void>;
  onClose: () => void;
}) {
  const [column, setColumn] = useState<Column | InitColumn>(
    () => editingColumn || initColumn,
  );

  const handleColumnField = (e: React.ChangeEvent<HTMLInputElement>) => {
    setColumn({ ...column, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editingColumn) {
      await onUpdate({ ...editingColumn, title: column.title });
    } else {
      await onCreate(column.title);
    }
    setColumn(initColumn);
    onClose();
  };

  return {
    column,
    handleColumnField,
    handleSubmit,
  };
}
