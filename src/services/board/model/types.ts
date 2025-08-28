import type { Card, Column } from "@/kernel/board";

export interface BoardApiContextType {
  getColumns: () => Promise<Column[]>;
  getCards: () => Promise<Card[]>;
  createCard: (card: Card) => Promise<void>;
  updateCard: (card: Card) => Promise<Card>;
  deleteCard: (id: string) => Promise<void>;
  createColumn: (column: Column) => Promise<Column>;
  updateColumn: (column: Column) => Promise<Column>;
  deleteColumn: (id: string) => Promise<void>;
}
