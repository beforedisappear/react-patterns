export type Column = {
  id: string;
  title: string;
  order: number;
};

export type InitColumn = Omit<Column, "id" | "order">;

export type Card = {
  id: string;
  title: string;
  description: string;
  columnId: string | null;
  order: number;
};

export type InitCard = Omit<Card, "id" | "order">;
