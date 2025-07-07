export interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

export interface Column {
  id: string;
  title: string;
  order: number;
}

export type ColumnsModalEvents = {
  clickAddColumn: Column[];
  clickEditColumn: Column;
  clickAddCard: string;
  clickEditCard: Card;
};
