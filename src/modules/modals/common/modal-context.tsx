import { createContext, useContext } from "react";
import { useModal } from "./use-modal";
import { GlobalModalProvider } from "@/interfaces/global-modal.context";

type ModalContext = ReturnType<typeof useModal>;

const modalContext = createContext<ModalContext | null>(null);

export const useModalContext = () => {
  const context = useContext(modalContext);

  if (!context) {
    throw new Error("useModalContext must be used within a ModalProvider");
  }

  return context;
};

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const modal = useModal();
  return (
    <GlobalModalProvider globalModal={modal}>
      <modalContext.Provider value={modal}>{children}</modalContext.Provider>
    </GlobalModalProvider>
  );
}
