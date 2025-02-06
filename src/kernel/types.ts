export type Card = {
  id: string;
  title: string;
  description: string;
  columnId: string | null;
  order: number;
};

export type Column = {
  id: string;
  title: string;
  order: number;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

export type DefaultUser = Omit<User, "id">;
export type DefaultColumn = Omit<Column, "id" | "order">;
export type DefaultCard = Omit<Card, "id" | "order">;
