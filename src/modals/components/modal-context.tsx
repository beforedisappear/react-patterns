import { createContext, useContext } from "react";
import { useModal } from "../hooks/use-modal";

type ModalContext = ReturnType<typeof useModal>;

export const modalContext = createContext<ModalContext | null>(null);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const modal = useModal();
  return (
    <modalContext.Provider value={modal}>{children}</modalContext.Provider>
  );
}

export const useModalContext = () => {
  const context = useContext(modalContext);

  if (!context) {
    throw new Error("useModalContext must be used within a ModalProvider");
  }

  return context;
};
