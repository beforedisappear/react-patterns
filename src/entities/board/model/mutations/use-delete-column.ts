import { deleteApiColumn } from "@/kernel/api";
import { useBoardStore } from "../board-store";

export const useDeleteColumn = () => {
  const removeColumnById = useBoardStore(
    ({ removeColumnById }) => removeColumnById,
  );

  const deleteColumn = async (columnId: string) => {
    await deleteApiColumn(columnId);
    removeColumnById(columnId);
  };

  return {
    deleteColumn,
    handleColumnDelete: (columnId: string) => () => deleteColumn(columnId),
  };
};
