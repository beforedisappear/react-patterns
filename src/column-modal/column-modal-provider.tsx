import { ReactNode } from "react";
import { columnModalContext } from "./column-modal-context";
import { useColumnModal } from "./hooks/use-column-modal";

export const ColumnModalProvider = ({ children }: { children: ReactNode }) => {
  const columnModal = useColumnModal();

  return (
    <columnModalContext.Provider value={columnModal}>
      {children}
    </columnModalContext.Provider>
  );
};
