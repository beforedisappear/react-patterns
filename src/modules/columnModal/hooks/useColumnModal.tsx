import { useState } from "react";
import { Column } from "../../../types";

export const useColumnModal = () => {
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);

  return {
    isColumnModalOpen,
    setIsColumnModalOpen,
    editingColumn,
    setEditingColumn,
  };
};
