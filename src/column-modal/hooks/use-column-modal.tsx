import { useState } from "react";
import { Column } from "../../hooks/types";

export function useColumnModal() {
  const [selectedColumn, setSelectedColumn] = useState<Column | null>(null);
  const [isEditingColumn, setIsEditingColumn] = useState(false);

  const clickAddColumn = (columns: Column[]) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title: "",
      order: columns.length,
    };

    setSelectedColumn(newColumn);
  };

  const clickEditColumn = (column: Column) => {
    setSelectedColumn(column);
    setIsEditingColumn(true);
  };

  const closeColumnModal = () => {
    setSelectedColumn(null);
    setIsEditingColumn(false);
  };

  return {
    selectedColumn,
    isEditingColumn,
    clickEditColumn,
    clickAddColumn,
    closeColumnModal,
  };
}
