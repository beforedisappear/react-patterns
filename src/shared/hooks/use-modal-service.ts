import { useState } from "react";

export const useModalService = () => {
  const [isOpen, setIsOpen] = useState<Record<string, boolean>>({});

  const getIsVisible = (id: string) => !!isOpen[id];

  const handleOpen = (id: string) => {
    setIsOpen((prevState) => ({ ...prevState, [id]: true }));
  };

  const handleClose = (id: string) => {
    setIsOpen((prevState) => ({ ...prevState, [id]: false }));
  };

  return {
    getIsVisible,
    handleOpen,
    handleClose,
  };
};
