import { useModalColumn } from "@/features/modals/modalColumn/hooks/useModalColumn";
import { useEffect } from "react";

export const useColumnEdit = () => {
  const { editingColumn, updateColumnTitle } = useModalColumn();
  useEffect(() => {
    if (editingColumn) {
      updateColumnTitle(editingColumn.title);
    } else {
      updateColumnTitle("");
    }
  }, [editingColumn]);
};
