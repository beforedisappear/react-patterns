import { useModalColumn } from "@/features/manage-board/modalColumn/model/useModalColumn";
import { useEffect } from "react";

export const useColumnEdit = () => {
  const { editingColumn, updateColumnTitle } = useModalColumn();
  useEffect(() => {
    if (editingColumn) {
      updateColumnTitle(editingColumn.title);
    } else {
      updateColumnTitle("");
    }
  }, [editingColumn, updateColumnTitle]);
};
