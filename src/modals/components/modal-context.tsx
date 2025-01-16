import { createContext } from "react";
import { useModal } from "../hooks/use-modal";

type ModalContext = ReturnType<typeof useModal>;

export const modalContext = createContext<ModalContext | null>(null);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const modal = useModal();
  return (
    <modalContext.Provider value={modal}>{children}</modalContext.Provider>
  );
}
