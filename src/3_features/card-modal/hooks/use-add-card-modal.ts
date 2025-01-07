import { useState } from 'react';

export const useAddCardModal = () => {
  const [isAddCardModalOpen, setIsAddCardModalModalOpen] =
    useState(false);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(
    null
  );
  const openCreateCardModal = (colId: string) => {
    setActiveColumnId(colId);
    setIsAddCardModalModalOpen(true);
  };

  return {
    openCreateCardModal,
    isAddCardModalOpen,
    activeColumnId,
    setIsAddCardModalModalOpen,
  };
};
