import type { Dispatch, SetStateAction, ChangeEvent } from "react";

import { useColumnEdit } from "../../hooks/use-column-edit";

export function useEditColumnForm({
  setIsEditColumnModalOpen,
  columnEdit: { editingColumn, setEditingColumn, columnTitle, setColumnTitle },
}: {
  setIsEditColumnModalOpen: Dispatch<SetStateAction<boolean>>;
  columnEdit: Pick<
    ReturnType<typeof useColumnEdit>,
    "editingColumn" | "setEditingColumn" | "columnTitle" | "setColumnTitle"
  >;
}) {
  const onSubmitColumn = (
    updateColumn: (id: string, title: string, order: number) => Promise<void>,
  ) => {
    if (editingColumn) {
      updateColumn(editingColumn.id, columnTitle, editingColumn.order);
    }

    setIsEditColumnModalOpen(false);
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
