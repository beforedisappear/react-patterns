import { useEffect, useState } from "react";
import { Column } from "../types";

export const useColumnModal = () => {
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

  return {
    isColumnModalOpen,
    setIsColumnModalOpen,
    editingColumn,
    setEditingColumn,
    columnTitle,
    setColumnTitle,
  };
};
