import { useEffect, useState } from "react";
import { Column, CreateColumnFn, UpdateColumnFn } from "./use-columns";

export function useColumnModal(
  createColumn: CreateColumnFn,
  updateColumn: UpdateColumnFn,
): {
  isColumnModalOpen: boolean;
  editingColumn: Column | null;
  columnTitle: string;
  setIsColumnModalOpen: (value: boolean) => void;
  setEditingColumn: (value: Column | null) => void;
  setColumnTitle: (value: string) => void;
  handleSubmitColumnModalForm: (e: React.FormEvent<HTMLFormElement>) => void;
} {
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [columnTitle, setColumnTitle] = useState("");

  useEffect(() => {
    if (editingColumn) {
      setColumnTitle(editingColumn.title);
    } else {
      setColumnTitle("");
    }
  }, [editingColumn]);

  const handleSubmitColumnModalForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (editingColumn) {
      updateColumn(editingColumn.id, columnTitle, editingColumn.order);
    } else {
      createColumn(columnTitle);
    }

    setIsColumnModalOpen(false);
    setEditingColumn(null);
    setColumnTitle("");
  };

  return {
    isColumnModalOpen,
    editingColumn,
    columnTitle,
    setIsColumnModalOpen,
    setEditingColumn,
    setColumnTitle,
    handleSubmitColumnModalForm,
  };
}
