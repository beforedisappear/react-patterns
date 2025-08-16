import { useContext } from "react";
import { ColumnModalContext } from "../model/ColumnModalContext";

/**
 * @deprecated use globalEventEmmiter instead
 */
export const useColumnModalContext = () => {
  const context = useContext(ColumnModalContext);
  if (!context) {
    throw new Error(
      "useColumnModalContext must be used within a ColumnModalProvider",
    );
  }
  return context;
};
