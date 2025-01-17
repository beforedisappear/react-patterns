import { useState } from "react";
import { Column, InitColumn } from "../types";

const initColumn: InitColumn = {
  title: "",
};

export function useColumnForm({
  editingColumn,
  isEditColumn,
  onUpdate,
  onCreate,
  onClose,
}: {
  editingColumn: Column | null;
  isEditColumn: boolean;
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
    if (isEditColumn) {
      await onUpdate(column as Column);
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
