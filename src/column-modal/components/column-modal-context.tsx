import { createContext } from "react";
import { useColumnModal } from "../hooks/use-column-modal";

type ColumnModalContextType = ReturnType<typeof useColumnModal>;

export const ColumnModalContext = createContext<ColumnModalContextType | null>(
  null,
);

export function ColumnModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const columnModal = useColumnModal();
  return (
    <ColumnModalContext.Provider value={columnModal}>
      {children}
    </ColumnModalContext.Provider>
  );
}
