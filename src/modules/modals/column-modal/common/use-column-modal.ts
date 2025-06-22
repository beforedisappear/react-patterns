import { Column } from "../../shared/types";
import { useState } from "react";

export function useColumnModal() {
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const openCreateModal = () => {
    setIsCreateModalOpen(true);
  };

  const closeCreateModal = () => {
    setIsCreateModalOpen(false);
  };

  const openEditModal = (column: Column) => {
    setEditingColumn(column);
    setIsEditModalOpen(true);
  };

  const closeEditModal = () => {
    setEditingColumn(null);
    setIsEditModalOpen(false);
  };

  return {
    editingColumn,
    isCreateModalOpen,
    isEditModalOpen,
    openCreateModal,
    closeCreateModal,
    openEditModal,
    closeEditModal,
  };
}
