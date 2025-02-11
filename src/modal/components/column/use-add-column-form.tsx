import type { Dispatch, SetStateAction, ChangeEvent } from "react";

import { useColumnEdit } from "../../hooks/use-column-edit";
import { ColumnModalProps } from "../../../shared/types";

export function useAddColumnForm({
  setIsCreateColumnModalOpen,
  columnEdit: { setEditingColumn, columnTitle, setColumnTitle },
}: {
  setIsCreateColumnModalOpen: Dispatch<SetStateAction<boolean>>;
  columnEdit: Pick<
    ReturnType<typeof useColumnEdit>,
    "setEditingColumn" | "columnTitle" | "setColumnTitle"
  >;
}) {
  const onSubmitColumn = (createColumn: ColumnModalProps["createColumn"]) => {
    createColumn(columnTitle);

    setIsCreateColumnModalOpen(false);
    setEditingColumn(null);
    setColumnTitle("");
  };

  const changeColumnTitle = (e: ChangeEvent<HTMLInputElement>) =>
    setColumnTitle(e.target.value);

  return {
    onSubmitColumn,
    changeColumnTitle,
  };
}
