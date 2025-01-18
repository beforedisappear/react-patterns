import { useEffect, useState } from "react";
import { Column, InitColumn } from "../types";

const initColumn: InitColumn = {
  title: "",
};

export function useColumnForm({
  editingColumn,
  updateColumn,
  createColumn,
  closeModal,
}: {
  editingColumn: Column | null;
  updateColumn: (column: Column) => Promise<void>;
  createColumn: (title: string) => Promise<void>;
  closeModal: () => void;
}) {
  const isEditColumn = !!editingColumn;

  const [column, setColumn] = useState<Column | InitColumn>(initColumn);

  useEffect(() => {
    if (isEditColumn) {
      setColumn(editingColumn as Column);
    } else {
      setColumn(initColumn as InitColumn);
    }
  }, [isEditColumn, editingColumn]);
  const handleColumnField = (e: React.ChangeEvent<HTMLInputElement>) => {
    setColumn({ ...column, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isEditColumn) {
      await updateColumn(column as Column);
    } else {
      await createColumn(column.title);
    }
    setColumn(initColumn);
    closeModal();
  };

  return {
    column,
    isEditColumn,
    handleColumnField,
    handleSubmit,
  };
}
