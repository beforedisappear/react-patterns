import { useState, useEffect } from "react";
import { Column } from "../../../types";

interface UseColumnFormProps {
  editingColumn: Column | null;
}

/**
 * @deprecated
 */
export const useColumnForm = ({ editingColumn }: UseColumnFormProps) => {
  const [columnTitle, setColumnTitle] = useState("");

  useEffect(() => {
    if (editingColumn) {
      setColumnTitle(editingColumn.title);
    } else {
      setColumnTitle("");
    }
  }, [editingColumn]);

  return { columnTitle, setColumnTitle };
};
