import { useEffect, useState } from "react";
import type { Column } from "../../shared/types";

export function useColumnEdit() {
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [columnTitle, setColumnTitle] = useState("");
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  useEffect(() => {
    if (editingColumn) {
      setColumnTitle(editingColumn.title);
    } else {
      setColumnTitle("");
    }
  }, [editingColumn]);

  return {
    editingColumn,
    setEditingColumn,
    columnTitle,
    setColumnTitle,
    activeColumnId,
    setActiveColumnId,
  };
}
