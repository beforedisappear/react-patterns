import { useStore } from "../../../shared/store";
import { useUpsertColumn } from "../../../entities/board";
import { Column, ColumnFormData } from "../domain.ts";

export const useColumnFormSubmit = (editingColumn: Column | null) => {
  const store = useStore();
  const { createColumn, updateColumn } = useUpsertColumn(store);

  const submit = ({ columnTitle }: ColumnFormData) => {
    if (editingColumn) {
      updateColumn(editingColumn.id, columnTitle, editingColumn.order);
      return;
    }
    createColumn(columnTitle);
  };

  return submit;
};
