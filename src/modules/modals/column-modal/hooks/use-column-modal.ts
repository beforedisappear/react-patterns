import { useState } from 'react';

export function useColumnModal() {
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [columnTitle, setColumnTitle] = useState('');

  const openEditColumnModal = (column: Column) => {
    setEditingColumn(column);
    setColumnTitle(column.title);
    setIsColumnModalOpen(true);
  };
  const openAddColumnModal = () => {
    setColumnTitle('');
    setIsColumnModalOpen(true);
  };

  const closeColumnModal = () => {
    setIsColumnModalOpen(false);
    setEditingColumn(null);
    setColumnTitle('');
  };

  const isOpenModalEdit = editingColumn && isColumnModalOpen;
  const isOpenModalAdd = editingColumn === null && isColumnModalOpen;

  return {
    isOpenModalAdd,
    isOpenModalEdit,
    openEditColumnModal,
    openAddColumnModal,
    closeColumnModal,
    editingColumn,
    columnTitle,
    setColumnTitle,
  };
}
