export type ColumnId = string;
export type CardId = string;

export interface Card {
  id: ColumnId;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

export interface Column {
  id: CardId;
  title: string;
  order: number;
}
