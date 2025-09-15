import { Column } from "@/kernel/board";

export const getNewColumns = (
  columns: Column[],
  sourceColumnId: string,
  targetColumnId: string,
) => {
  const sourceIndex = columns.findIndex((col) => col.id === sourceColumnId);
  const targetIndex = columns.findIndex((col) => col.id === targetColumnId);

  const newColumns = [...columns];
  const [movedColumn] = newColumns.splice(sourceIndex, 1);
  newColumns.splice(targetIndex, 0, movedColumn);

  // Update orders
  const updatedColumns: Column[] = newColumns.map((col, index) => ({
    ...col,
    order: index,
  }));

  return updatedColumns;
};
