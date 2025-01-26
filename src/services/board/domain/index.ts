export type ColumnId = string;
export type CardId = string;

export interface Card {
  id: CardId;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

export interface Column {
  id: ColumnId;
  title: string;
  order: number;
}

export type Board = {
  columns: Column[];
  cards: Card[];
};
