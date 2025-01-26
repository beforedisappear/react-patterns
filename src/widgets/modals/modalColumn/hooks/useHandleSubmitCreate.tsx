import { useCallback } from "react";
import { useModalColumn } from "./useModalColumn";

export const useHandleSubmitCreate = (
  createColumn: (title: string) => Promise<void>,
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
      createColumn(columnTitle);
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
      createColumn,
    ],
  );

  return handleSubmit;
};
