export type ColumnModalProps = {
  updateColumn: ({
    id,
    order,
    title,
  }: {
    id: string;
    title: string;
    order: number;
  }) => Promise<void>;
  createColumn: (title: string) => Promise<void>;
};
