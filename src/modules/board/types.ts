export type Card = {
  id: string;
  title: string;
  description: string;
  columnId: string | null;
  order: number;
};

export type CreatingCard = Omit<Card, "id" | "order">;

export type Column = {
  id: string;
  title: string;
  order: number;
};
