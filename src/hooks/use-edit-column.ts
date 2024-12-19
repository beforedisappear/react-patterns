import { useState } from "react";
import { Column } from "../types";

export function useEditColumn() {
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);

  return {
    editingColumn,
    setEditingColumn,
  };
}
