import { TColumn } from '@/entities/board';

import { useState } from 'react';

export const useColumnModal = () => {
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [editingColumn, setEditingColumn] = useState<TColumn | null>(null);

  const handleSetEditingColumn = (c: TColumn | null) => {
    setEditingColumn(c);
  };

  const handleOpenChange = (o: boolean) => {
    if (!o) {
      setEditingColumn(null);
    }
    setIsColumnModalOpen(o);
  };

  const openEditColumnModal = (column: TColumn) => {
    setEditingColumn(column);
    setIsColumnModalOpen(true);
  };

  const openCreateColumnModal = () => {
    setIsColumnModalOpen(true);
    setEditingColumn(null);
  };

  return {
    isColumnModalOpen,
    editingColumn,
    setEditingColumn: handleSetEditingColumn,
    setIsColumnModalOpen: handleOpenChange,
    openEditColumnModal,
    openCreateColumnModal,
  };
};
