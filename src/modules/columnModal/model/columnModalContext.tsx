import { createContext } from "react";
import { useColumnModal } from "../hooks/useColumnModal";

type ColumnModalContextType = ReturnType<typeof useColumnModal>;

export const ColumnModalContext = createContext<ColumnModalContextType | null>(
  null,
);
