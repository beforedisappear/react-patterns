import { createContext, useContext } from "react";
import { useColumnModal } from "./hooks/use-column-modal";

export type ColumnModalContextType = ReturnType<typeof useColumnModal>;

export const columnModalContext = createContext<null | ColumnModalContextType>(
  null,
);

export const useColumnModalContext = () => {
  const context = useContext(columnModalContext);

  if (!context) {
    throw new Error(
      "can`t use useColumnModalContext without ColumnModalProvider",
    );
  }
  return context;
};
