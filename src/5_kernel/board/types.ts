export type TCard = {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
};

export type TColumn = {
  id: string;
  title: string;
  order: number;
};
