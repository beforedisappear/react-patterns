export type CardModelProps = {
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => Promise<void>;
  createCard: (columnId: string, title: string, description: string) => Promise<void>;
  columns: Column[];
};
