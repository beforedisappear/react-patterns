import { Column } from '../model/types';
import { useState } from 'react';

export const useColumnModal = ({
  createColumn,
  updateColumn,
}: {
  createColumn?: (columnTitle: string) => void;
  updateColumn?: (id: string, columnTitle: string, order: number) => void;
}) => {
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [columnTitle, setColumnTitle] = useState('');
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);

  const handleColumnModalSubmit = (columnTitle: string) => {
    if (editingColumn) {
      updateColumn?.(editingColumn.id, columnTitle, editingColumn.order);
    } else {
      createColumn?.(columnTitle);
    }
    setIsColumnModalOpen(false);
    setEditingColumn(null);
    setColumnTitle('');
  };

  const handleSetEditingColumn = (c: Column | null) => {
    setColumnTitle(c?.title ?? '');
    setEditingColumn(c);
  };

  const handleOpenChange = (o: boolean) => {
    if (!o) {
      setEditingColumn(null);
    }
    setIsColumnModalOpen(o);
  };

  return {
    isColumnModalOpen,
    columnTitle,
    editingColumn,
    setEditingColumn: handleSetEditingColumn,
    setIsColumnModalOpen: handleOpenChange,
    setColumnTitle,
    handleColumnModalSubmit,
  };
};
