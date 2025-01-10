import { useState } from "react";
import { Column } from "../../hooks/use-columns";

export function useColumnModal() {
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const editColumn = (column: Column) => {
    setEditingColumn(column);
    openModal();
  };

  const closeColumnModal = () => {
    closeModal();
    setEditingColumn(null);
  };

  return {
    editingColumn,
    isColumnModalOpen: isModalOpen,
    openColumnModal: openModal,
    editColumn,
    closeColumnModal,
  };
}
