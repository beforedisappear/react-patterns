import { useEffect } from "react";
import { Column } from "../../hooks/types";
import { useColumnFormData } from "../shared/use-column-form-data";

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
