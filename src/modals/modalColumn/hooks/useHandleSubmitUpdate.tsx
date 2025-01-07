import { useCallback } from "react";
import { useModalColumn } from "./useModalColumn";

export const useHandleSubmitUpdate = (
  updateColumn: (id: string, order: number, title?: string) => Promise<void>,
) => {
  const {
    setIsColumnModalOpen,
    setEditingColumn,
    columnTitle,
    editingColumn,
    setColumnTitle,
  } = useModalColumn();
  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (editingColumn) {
        await updateColumn(editingColumn.id, editingColumn.order, columnTitle);
      }
      setIsColumnModalOpen(false);
      setEditingColumn(null);
      setColumnTitle("");
    },
    [
      setIsColumnModalOpen,
      setEditingColumn,
      columnTitle,
      editingColumn,
      setColumnTitle,
      updateColumn,
    ],
  );

  return handleSubmit;
};
