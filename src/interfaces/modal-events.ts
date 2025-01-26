export interface CardType {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

export interface ColumnType {
  id: string;
  title: string;
  order: number;
}

export type ModalEvents = {
  updateEditingCard: CardType;
  updateEditingColumn: ColumnType;
}

        