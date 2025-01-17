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

const createColumn = (title: string, order: number): Column => {
  return {
    id: crypto.randomUUID(),
    title,
    order,
  };
};

const createCard = ({
  columnId,
  title,
  description,
  order,
}: {
  columnId: ColumnId;
  title: string;
  description: string;
  order: number;
}) => {
  return {
    id: crypto.randomUUID(),
    columnId,
    title,
    description,
    order,
  };
};
