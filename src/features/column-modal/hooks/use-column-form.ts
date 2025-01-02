import { TColumn } from '@/entities/board';

import { useEffect, useState } from 'react';

export const useColumnForm = ({
  createColumn,
  updateColumn,
  editingColumn,
}: {
  editingColumn?: TColumn | null;
  createColumn?: (columnTitle: string) => void;
  updateColumn?: (id: string, columnTitle: string, order: number) => void;
}) => {
  const [columnTitle, setColumnTitle] = useState('');

  const handleColumnModalSubmit = (columnTitle: string) => {
    if (editingColumn) {
      updateColumn?.(editingColumn.id, columnTitle, editingColumn.order);
    } else {
      createColumn?.(columnTitle);
    }
    // setIsColumnModalOpen(false);
    // setEditingColumn(null);
    setColumnTitle('');
  };

  useEffect(() => {
    if (editingColumn) setColumnTitle(editingColumn.title);
  }, [editingColumn]);

  return {
    columnTitle,
    setColumnTitle,
    handleColumnModalSubmit,
  };
};
