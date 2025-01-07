import { useCallback } from "react";
import { useModalColumn } from "./useModalColumn";

export const useHandleSubmitCreate = (createColumn: (title: string) => Promise<void>) => {
  const { setIsColumnModalOpen, setEditingColumn, columnTitle, editingColumn, setColumnTitle } = useModalColumn()
  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      createColumn(columnTitle);
      setIsColumnModalOpen(false);
      setEditingColumn(null);
      setColumnTitle("");
    },
    [setIsColumnModalOpen, setEditingColumn, columnTitle, editingColumn, setColumnTitle, createColumn]
  );

  return handleSubmit;
};