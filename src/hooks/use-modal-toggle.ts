import { useState } from "react";

export function useModalToggle() {
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);

  return {
    isColumnModalOpen,
    setIsColumnModalOpen,
    isCardModalOpen,
    setIsCardModalOpen,
  };
}
