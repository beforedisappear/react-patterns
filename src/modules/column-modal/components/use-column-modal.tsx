import { Column } from "@/interfaces/todolist";
import { useState } from "react";

export function useColumnModal() {
  const [selectedColumn, setSelectedColumn] = useState<Column | null>(null);
  const [isEditingColumn, setIsEditingColumn] = useState(false);
  const [idOpenedColumnModal, setIdOpenedColumnModal] = useState<
    "" | "add-column" | "update-column"
  >("");

  const clickAddColumn = (columns: Column[]) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title: "",
      order: columns.length,
    };

    setSelectedColumn(newColumn);
    setIdOpenedColumnModal("add-column");
  };

  const clickEditColumn = (column: Column) => {
    setSelectedColumn(column);
    setIsEditingColumn(true);
    setIdOpenedColumnModal("update-column");
  };

  const closeColumnModal = () => {
    setSelectedColumn(null);
    setIsEditingColumn(false);
    setIdOpenedColumnModal("");
  };

  return {
    selectedColumn,
    isEditingColumn,
    clickEditColumn,
    clickAddColumn,
    closeColumnModal,
    idOpenedColumnModal,
  };
}
