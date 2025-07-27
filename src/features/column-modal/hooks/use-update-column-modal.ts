import { useEffect } from "react";
import { useColumnFormData } from "../components/use-column-form-data";
import { Column } from "@/interfaces/todolist";

export function useUpdateColumnModal({
  updateColumn,
  selectedColumn,
}: {
  updateColumn: (column: Column) => Promise<void>;
  selectedColumn: Column | null;
}) {
  const { columnFormData, handleChangeColumnTitle, handleSetColumnData } =
    useColumnFormData();

  useEffect(() => {
    handleSetColumnData(selectedColumn);
  }, [handleSetColumnData, selectedColumn]);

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

  return { columnFormData, handleChangeColumnTitle, handleUpdateColumn };
}
