import { useModalColumn } from "@/widgets/modals/modalColumn/hooks/useModalColumn";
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
