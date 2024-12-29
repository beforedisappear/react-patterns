export type Card = {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
  userId?: string | null;
};

export type Column = {
  id: string;
  title: string;
  order: number;
};

export type User = {
  id: string;
  name: string;
};
