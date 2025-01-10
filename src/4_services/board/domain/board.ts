export type TCard = {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  workerId?: string;
  order: number;
};

export type TColumn = {
  id: string;
  title: string;
  order: number;
};

export const sortByOrder = <T extends { order: number }>(items: T[]): T[] => {
  return [...items].sort((a, b) => a.order - b.order);
};
