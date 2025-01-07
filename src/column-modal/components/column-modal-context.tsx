import { createContext, useContext } from "react";
import { useColumnModal } from "../hooks/use-column-modal";

type ColumnModalContextType = ReturnType<typeof useColumnModal>;

export const ColumnModalContext = createContext<ColumnModalContextType | null>(
  null,
);

export const useColumnModalContext = () => {
  const context = useContext(ColumnModalContext);
  if (!context) {
    throw new Error(
      "ColumnModalContext must be used within a ColumnModalProvider",
    );
  }
  return context;
};
