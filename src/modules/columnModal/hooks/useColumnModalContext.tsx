import { useContext } from "react";
import { ColumnModalContext } from "../model/columnModalContext";

export const useColumnModalContext = () => {
  const context = useContext(ColumnModalContext);
  if (!context) {
    throw new Error(
      "useColumnModalContext must be used within a ColumnModalProvider",
    );
  }
  return context;
};
