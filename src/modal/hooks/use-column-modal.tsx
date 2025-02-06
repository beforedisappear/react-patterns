import { useState } from "react";

import { useColumnEdit } from "./use-column-edit";
import { Column } from "../../shared/types";

export function useColumnModal() {
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);

  const {
    setEditingColumn,
    activeColumnId,
    setActiveColumnId,
    columnTitle,
    editingColumn,
    setColumnTitle,
  } = useColumnEdit();

  const addColumn = () => setIsColumnModalOpen(true);

  const editColumn = (column: Column) => {
    setEditingColumn(column);
    setIsColumnModalOpen(true);
  };

  const closeColumnModal = () => {
    setIsColumnModalOpen(false);
    setEditingColumn(null);
  };

  return {
    isColumnModalOpen,
    activeColumnId,
    columnEdit: {
      editingColumn,
      setEditingColumn,
      columnTitle,
      setColumnTitle,
    },
    setActiveColumnId,
    setIsColumnModalOpen,
    addColumn,
    editColumn,
    closeColumnModal,
  };
}
