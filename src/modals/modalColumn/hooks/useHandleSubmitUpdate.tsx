import { useCallback } from "react";
import { useModalColumn } from "./useModalColumn";

export const useHandleSubmitUpdate = (
  updateColumn: (id: string, order: number, title?: string) => Promise<void>,
) => {
  const {
    toggleColumnModal,
    updateEditingColumn,
    columnTitle,
    editingColumn,
    updateColumnTitle,
  } = useModalColumn();
  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (editingColumn) {
        await updateColumn(editingColumn.id, editingColumn.order, columnTitle);
      }
      toggleColumnModal(false);
      updateEditingColumn(null);
      updateColumnTitle("");
    },
    [
      toggleColumnModal,
      updateEditingColumn,
      columnTitle,
      editingColumn,
      updateColumnTitle,
      updateColumn,
    ],
  );

  return handleSubmit;
};
