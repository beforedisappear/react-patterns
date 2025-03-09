import { useState } from 'react';

export function useColumnModal() {
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [columnTitle, setColumnTitle] = useState('');

  const openColumnModal = (column?: Column) => {
    if (column) {
      setEditingColumn(column);
      setColumnTitle(column.title);
    } else {
      setColumnTitle('');
    }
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
    openColumnModal,
    closeColumnModal,
    editingColumn,
    columnTitle,
    setColumnTitle,
  };
}
