import { useState } from "react";

import { useColumnEdit } from "./use-column-edit";
import { Column } from "../../shared/types";

export function useColumnModal() {
  const [isCreateColumnModalOpen, setIsCreateColumnModalOpen] = useState(false);
  const [isEditColumnModalOpen, setIsEditColumnModalOpen] = useState(false);

  const {
    setEditingColumn,
    activeColumnId,
    setActiveColumnId,
    columnTitle,
    editingColumn,
    setColumnTitle,
  } = useColumnEdit();

  const addColumn = () => setIsCreateColumnModalOpen(true);

  const editColumn = (column: Column) => {
    setEditingColumn(column);
    setIsEditColumnModalOpen(true);
  };

  const closeColumnModal = () => {
    setIsCreateColumnModalOpen(false);
    setIsEditColumnModalOpen(false);
    setEditingColumn(null);
  };

  return {
    isCreateColumnModalOpen,
    isEditColumnModalOpen,
    activeColumnId,
    columnEdit: {
      editingColumn,
      setEditingColumn,
      columnTitle,
      setColumnTitle,
    },
    setActiveColumnId,
    setIsCreateColumnModalOpen,
    setIsEditColumnModalOpen,
    addColumn,
    editColumn,
    closeColumnModal,
  };
}
