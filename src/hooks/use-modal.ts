import { useState } from "react";

export function useModal() {
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);

  return {
    isColumnModalOpen,
    isCardModalOpen,
    openColumnModal: () => setIsColumnModalOpen(true),
    closeColumnModal: () => setIsColumnModalOpen(false),
    openCardModal: () => setIsCardModalOpen(true),
    closeCardModal: () => setIsCardModalOpen(false),
  };
}
