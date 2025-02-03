export type Column = {
  id: string;
  title: string;
  order: number;
};

export type DefaultColumn = Omit<Column, "id" | "order">;

export type Card = {
  id: string;
  title: string;
  description: string;
  columnId: string | null;
  order: number;
};

export type DefaultCard = Omit<Card, "id" | "order">;

export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

export type DefaultUser = Omit<User, "id">;
