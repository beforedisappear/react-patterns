export interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
  userId?: string | null;
}

export interface Column {
  id: string;
  title: string;
  order: number;
}

export type CardFormData = {
  cardTitle: string;
  cardDescription: string;
  cardColumnId: string;
  cardUserId: string | null;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};
