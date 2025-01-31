import React from "react";
import { Card } from "./use-cards";
import { Column } from "./use-columns";

export interface BoardModal {
  editingCard: Card | null;
  addCardClick: (columnId: string) => void;
  editCardClick: (card: Card) => void;
  closeCardModal: () => void;
  openedModalCardId: null | "edit" | "add";
  activeColumnId: string | null;
  addColumnClick: () => void;
  editColumnClick: (column: Column) => void;
  closeColumnModal: () => void;
  editingColumn: Column | null;
  openedModalColumnId: null | "update" | "create";
}

export const boardModalsContext = React.createContext<BoardModal | null>(null);

export function useBoardModal() {
  const context = React.useContext(boardModalsContext);

  if (!context) {
    throw new Error("useBoardModal must be used within a BoardModalProvider");
  }

  return context;
}

export function BoardModalProvider({
  children,
  value,
}: {
  children: React.ReactNode;
  value: BoardModal;
}) {
  return (
    <boardModalsContext.Provider value={value}>
      {children}
    </boardModalsContext.Provider>
  );
}
