import { Column } from "../../domain";

const getUpdatedColumns = ({
  columns,
  draggedColumnId,
  targetColumnId,
}: {
  columns: Column[];
  draggedColumnId: string;
  targetColumnId: string;
}) => {
  const sourceIndex = columns.findIndex((col) => col.id === draggedColumnId);
  const targetIndex = columns.findIndex((col) => col.id === targetColumnId);

  const newColumns = [...columns];
  const [movedColumn] = newColumns.splice(sourceIndex, 1);
  newColumns.splice(targetIndex, 0, movedColumn);

  return newColumns.map((col, index) => ({
    ...col,
    order: index,
  }));
};

export const dropColumnService = {
  getUpdatedColumns,
};
