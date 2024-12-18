import { useState } from "react";
import { Column } from "../domain.ts";

export const useColumnFormModal = () => {
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);

  const [editingColumn, setEditingColumn] = useState<Column | null>(null);

  const onClose = () => {
    setIsColumnModalOpen(false);
    setEditingColumn(null);
  };

  const onAddColumnModalOpen = () => setIsColumnModalOpen(true);

  const handleEditColumnModalOpen = (column: Column) => () => {
    setEditingColumn(column);
    setIsColumnModalOpen(true);
  };

  return {
    isColumnModalOpen,
    editingColumn,
    onAddColumnModalOpen,
    handleEditColumnModalOpen,
    onClose,
  };
};
