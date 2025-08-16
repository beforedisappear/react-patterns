import { useState } from "react";
import type { Column } from "@/interfaces/board";

export const useColumnModal = () => {
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);

  const onCloseAddColumnModal = () => {
    setIsColumnModalOpen(false);
  };

  const onCloseEditColumnModal = () => {
    setIsColumnModalOpen(false);
    setEditingColumn(null);
  };

  const onOpenAddColumnModal = () => {
    setIsColumnModalOpen(true);
  };

  const onOpenEditColumnModal = (column: Column) => {
    setEditingColumn(column);
    setIsColumnModalOpen(true);
  };

  return {
    isColumnModalOpen,
    setIsColumnModalOpen,
    editingColumn,
    setEditingColumn,
    onCloseAddColumnModal,
    onCloseEditColumnModal,
    onOpenAddColumnModal,
    onOpenEditColumnModal,
  };
};
