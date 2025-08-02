import { createContext } from "react";
import { useContext } from "react";
import { Card, Column } from "../types";

export interface BoardApiContextType {
  getColumns: () => Promise<Column[]>;
  getCards: () => Promise<Card[]>;
  createCard: (card: Card) => Promise<void>;
  updateCard: (card: Card) => Promise<Card>;
  deleteCard: (id: string) => Promise<void>;
}

export const BoardApiContext = createContext<BoardApiContextType | null>(null);

export const useBoardApi = () => {
  const context = useContext(BoardApiContext);

  if (!context) {
    throw new Error("useBoardApi must be used within a BoardApiProvider");
  }

  return context;
};
