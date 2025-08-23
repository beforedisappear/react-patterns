import { createContext } from "react";
import { useColumnModal } from "./useColumnModal";

type ColumnModalContextType = ReturnType<typeof useColumnModal>;

/**
 * @deprecated use globalEventEmmiter instead
 */
export const ColumnModalContext = createContext<ColumnModalContextType | null>(
  null,
);
