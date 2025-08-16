import { useEffect, useState } from "react";
import type { Column } from "@/interfaces/board";

interface UseColumnEditFormProps {
  editingColumn: Column | null;
}

export const useColumnEditForm = ({
  editingColumn,
}: UseColumnEditFormProps) => {
  const [columnTitle, setColumnTitle] = useState(editingColumn?.title || "");

  useEffect(() => {
    if (editingColumn) {
      setColumnTitle(editingColumn.title);
    }
  }, [editingColumn]);

  const handleColumnTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setColumnTitle(e.target.value);
  };

  const resetForm = () => {
    setColumnTitle("");
  };

  return { columnTitle, handleColumnTitleChange, resetForm };
};
