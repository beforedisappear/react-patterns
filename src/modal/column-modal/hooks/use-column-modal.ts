import { useState } from "react";
import { Column } from "../../../hooks/use-columns";

export const useModal = () => {
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [openedModalId, setOpenedModalId] = useState<
    null | "update" | "create"
  >(null);

  const addColumnClick = () => setOpenedModalId("create");

  const editColumnClick = (column: Column) => {
    setEditingColumn(column);
    setOpenedModalId("update");
  };

  const closeColumnModal = () => {
    setOpenedModalId(null);
    setEditingColumn(null);
  };

  return {
    addColumnClick,
    editColumnClick,
    closeColumnModal,
    editingColumn,
    openedModalColumnId: openedModalId,
  };
};
