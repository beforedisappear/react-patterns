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

  const closeColumnModal = ({ clearTitle }: { clearTitle?: boolean }) => {
    setIsColumnModalOpen(false);
    setEditingColumn(null);
    if (clearTitle) {
      setColumnTitle('');
    }
  };

  return {
    isColumnModalOpen,
    openColumnModal,
    closeColumnModal,
    editingColumn,
    columnTitle,
    setColumnTitle,
  };
}
