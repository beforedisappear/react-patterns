import { useColumnModal } from "./use-column-modal.ts";
import { createContext, useContext } from "react";

type ColumnModalContext = ReturnType<typeof useColumnModal>;

const columnModalContext = createContext<ColumnModalContext | null>(null);

export const useColumnModalContext = () => {
  const context = useContext(columnModalContext);
  if (!context) {
    throw new Error(
      "useColumnModalContext must be used within a ColumnModalContext",
    );
  }
  return context;
};

export const ColumnModalContext = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const columnModal = useColumnModal();

  return (
    <columnModalContext.Provider value={columnModal}>
      {children}
    </columnModalContext.Provider>
  );
};
