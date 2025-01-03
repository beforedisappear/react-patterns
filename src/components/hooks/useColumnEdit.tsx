import { useEffect, useState } from "react";

interface Column {
  id: string;
  title: string;
  order: number;
}

export const useColumnEdit = () => {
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
    setEditingColumn,
    columnTitle,
    editingColumn,
    setColumnTitle,
  };
};
