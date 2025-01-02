import { TColumn } from '@/entities/board';

import { useColumnModalContext } from '../model/context';

export const useColumnModalOpen = () => {
  const { setEditingColumn, setIsColumnModalOpen } = useColumnModalContext();

  return {
    openEditColumn: (column: TColumn) => {
      setEditingColumn(column);
      setIsColumnModalOpen(true);
    },
    openCreateColumn: () => setIsColumnModalOpen(true),
  };
};
