import React, { createContext, FC, useState } from "react";

type ModalProviderProps = {
  children: React.ReactNode;
};

interface ModalContextType {
  openModal: (modalId: string) => void;
  closeModal: () => void;
  currentModalId: string | null;
}

export const ModalContext = createContext<ModalContextType | null>(null);

export const ModalProvider: FC<ModalProviderProps> = ({ children }) => {
  const [currentModalId, setCurrentModalId] = useState<string | null>(null);

  const openModal = (modalId: string) => {
    setCurrentModalId(modalId);
  };

  const closeModal = () => {
    setCurrentModalId(null);
  };

  return (
    <ModalContext.Provider value={{ currentModalId, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  );
};
