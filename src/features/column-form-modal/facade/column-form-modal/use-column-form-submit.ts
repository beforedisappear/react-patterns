import { useUpsertColumn } from "@/entities/board";

import { Column, ColumnFormData } from "../../domain";

export const useColumnFormSubmit = (editingColumn: Column | null) => {
  const { createColumn, updateColumn } = useUpsertColumn();

  const submit = ({ columnTitle }: ColumnFormData) => {
    if (editingColumn) {
      updateColumn({
        id: editingColumn.id,
        title: columnTitle,
        order: editingColumn.order,
      });
      return;
    }
    createColumn({ title: columnTitle });
  };

  return submit;
};
