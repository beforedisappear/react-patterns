import { useEffect } from "react";
import { useModalColumn } from "@/modals/modalColumn/hooks/useModalColumn";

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
