import { TColumn } from '@/entities/board';

import { useState } from 'react';

export const useEditColumnModal = () => {
  const [editingColumn, setEditingColumn] = useState<TColumn | null>(null);
  const [isEditColumnModalOpen, setIsEditColumnModalOpen] = useState(false);

  const handleOpenChange = (open: boolean) => {
    if (!open) setEditingColumn(null);
    setIsEditColumnModalOpen(open);
  };

  const openEditColumnModal = (column: TColumn) => {
    setEditingColumn(column);
    setIsEditColumnModalOpen(true);
  };

  return {
    openEditColumnModal,
    handleOpenChange,
    editingColumn,
    isEditColumnModalOpen,
    setIsEditColumnModalOpen,
  };
};
