import { useState } from "react";

import { useColumnEdit } from "./use-column-edit";
import { useColumnEvent } from "@/interfaces/column-modal-events";

import type { Column } from "@/interfaces/column-modal-events";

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
  useColumnEvent("addColumn", () => {
    setIsCreateColumnModalOpen(true);
  });

  useColumnEvent("editColumn", (column: Column) => {
    setEditingColumn(column);
    setIsEditColumnModalOpen(true);
  });

  useColumnEvent("closeColumnModal", () => {
    setIsCreateColumnModalOpen(false);
    setIsEditColumnModalOpen(false);
    setEditingColumn(null);
  });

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
  };
}
