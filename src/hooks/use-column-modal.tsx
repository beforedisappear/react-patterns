import { useState } from "react";
import { Column } from "./types";

export default function useColumnModal({ columns }: { columns: Column[] }) {
  const [selectedColumn, setSelectedColumn] = useState<Column | null>(null);
  const [isEditingColumn, setIsEditingColumn] = useState(false);

  const clickAddColumn = () => {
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
