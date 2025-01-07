import { useEffect } from "react";
import { useModalColumn } from "../../modals/modalColumn/hooks/useModalColumn";

export const useColumnEdit = () => {
  const { editingColumn, setColumnTitle } = useModalColumn();
  useEffect(() => {
    if (editingColumn) {
      setColumnTitle(editingColumn.title);
    } else {
      setColumnTitle("");
    }
  }, [editingColumn]);
};
