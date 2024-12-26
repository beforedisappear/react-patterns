import { useUpsertColumn } from "@/entities/board";
import { Column, ColumnFormData } from "../domain.ts";

export const useColumnFormSubmit = (editingColumn: Column | null) => {
  const { createColumn, updateColumn } = useUpsertColumn();

  const submit = ({ columnTitle }: ColumnFormData) => {
    if (editingColumn) {
      updateColumn(editingColumn.id, columnTitle, editingColumn.order);
      return;
    }
    createColumn(columnTitle);
  };

  return submit;
};
