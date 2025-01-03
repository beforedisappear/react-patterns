import { useState } from 'react';

export const useAddColumnModal = () => {
  const [isAddColumnModalOpen, setIsAddColumnModalOpen] = useState(false);

  const openCreateColumnModal = () => {
    setIsAddColumnModalOpen(true);
  };

  return {
    isAddColumnModalOpen,
    setIsAddColumnModalOpen,
    openCreateColumnModal,
  };
};
