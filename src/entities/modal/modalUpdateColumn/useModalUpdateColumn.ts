import { useEffect, useState } from "react";
import { IColumn } from "@/shared/types.ts";

const useModalsUpdateColumn
  = (
  {
    updateColumn,
    editingColumn,
    onModalClose,
  }:
  {
    updateColumn: (
      id: string, title: string, order: number
    ) => Promise<void>;
    editingColumn: IColumn | null
    onModalClose: () => void
  }
) => {
  const columnTitleState = useState("");
  const [columnTitle, setColumnTitle] = columnTitleState;

  const resetModal = () => {
    setColumnTitle("");
  }

  const submitColumn = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (editingColumn) {
      updateColumn(editingColumn.id, columnTitle, editingColumn.order)
    }

    resetModal();
    onModalClose()
  };

  useEffect(() => {
    if (editingColumn) {
      setColumnTitle(editingColumn.title);
    } else {
      setColumnTitle("");
    }
  }, [editingColumn]);

  return { submitColumn, columnTitle, setColumnTitle }
}

export default useModalsUpdateColumn
