import type { Dispatch, SetStateAction, ChangeEvent } from "react";

import { useColumnEdit } from "./use-column-edit";

export function useColumnForm({
  setIsColumnModalOpen,
  columnEdit: { editingColumn, setEditingColumn, columnTitle, setColumnTitle },
}: {
  setIsColumnModalOpen: Dispatch<SetStateAction<boolean>>;
  columnEdit: Pick<
    ReturnType<typeof useColumnEdit>,
    "editingColumn" | "setEditingColumn" | "columnTitle" | "setColumnTitle"
  >;
}) {
  const onSubmitColumn = (
    updateColumn: (id: string, title: string, order: number) => Promise<void>,
    createColumn: (title: string) => Promise<void>,
  ) => {
    if (editingColumn) {
      updateColumn(editingColumn.id, columnTitle, editingColumn.order);
    } else {
      createColumn(columnTitle);
    }
    setIsColumnModalOpen(false);
    setEditingColumn(null);
    setColumnTitle("");
  };

  const changeColumnTitle = (e: ChangeEvent<HTMLInputElement>) =>
    setColumnTitle(e.target.value);

  return {
    editingColumn,
    onSubmitColumn,
    changeColumnTitle,
  };
}
