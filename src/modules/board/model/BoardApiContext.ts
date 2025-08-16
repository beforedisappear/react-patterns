import { createContext } from "react";
import type { Card, Column } from "@/interfaces/board";

export interface BoardApiContextType {
  getColumns: () => Promise<Column[]>;
  getCards: () => Promise<Card[]>;
  createCard: (card: Card) => Promise<void>;
  updateCard: (card: Card) => Promise<Card>;
  deleteCard: (id: string) => Promise<void>;
}

export const BoardApiContext = createContext<BoardApiContextType | null>(null);
