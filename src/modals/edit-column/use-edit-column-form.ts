import { useEffect, useState } from "react";
import { Column, InitColumn } from "../common/types";

const initColumn: InitColumn = {
  title: "",
};

export function useEditColumnForm({
  editingColumn,
  updateColumn,
  closeModal,
}: {
  editingColumn: Column | null;
  updateColumn: (column: Column) => Promise<void>;
  closeModal: () => void;
}) {
  const [column, setColumn] = useState<Column | InitColumn>(initColumn);

  useEffect(() => {
    if (editingColumn) {
      setColumn(editingColumn as Column);
    }
  }, [editingColumn]);
  const handleColumnField = (e: React.ChangeEvent<HTMLInputElement>) => {
    setColumn({ ...column, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editingColumn) {
      await updateColumn(column as Column);
    }
    resetColumn();
    closeModal();
  };

  const resetColumn = () => {
    setColumn(initColumn);
  };

  return {
    column,
    handleColumnField,
    handleSubmit,
  };
}
