import { useEffect } from "react";
import { useModalColumn } from "../Modals/ModalColumn/useModalColumn";

export const useColumnEdit = () => {
  const {editingColumn, setColumnTitle} = useModalColumn()
  useEffect(() => {
    if (editingColumn) {
      setColumnTitle(editingColumn.title);
    } else {
      setColumnTitle("");
    }
  }, [editingColumn]);
  
};
