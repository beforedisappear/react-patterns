import { ChangeEventHandler, useEffect, useState } from "react";
import { Column } from "../../hooks/types";

export function useColumnForm({
  addColumn,
  updateColumn,
  selectedColumn,
}: {
  selectedColumn: Column | null;
  addColumn: (column: Column) => Promise<void>;
  updateColumn: (updateColumn: Column) => Promise<void>;
}) {
  const [columnFormData, setColumnFormData] = useState<Column | null>(null);

  useEffect(() => {
    setColumnFormData(selectedColumn);
  }, [selectedColumn]);

  const handleChangeColumnTitle: ChangeEventHandler<HTMLInputElement> = (e) => {
    setColumnFormData((prev) => ({ ...prev!, title: e.target.value }));
  };

  const handleAddColumn = async () => {
    if (!columnFormData) {
      return;
    }

    try {
      await addColumn(columnFormData);
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdateColumn = async () => {
    if (!columnFormData) {
      return;
    }

    try {
      updateColumn(columnFormData);
    } catch (error) {
      console.error(error);
    }
  };

  return {
    columnFormData,
    handleChangeColumnTitle,
    handleAddColumn,
    handleUpdateColumn,
  };
}
