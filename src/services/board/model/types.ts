import type { Card, Column } from "@/kernel/board";

export interface BoardApiContextType {
  getColumns: () => Promise<Column[]>;
  getCards: () => Promise<Card[]>;
  createCard: (card: Card) => Promise<void>;
  updateCard: (card: Card) => Promise<Card>;
  deleteCard: (id: string) => Promise<void>;
  updateColumn: (column: Column) => Promise<Column>;
}
