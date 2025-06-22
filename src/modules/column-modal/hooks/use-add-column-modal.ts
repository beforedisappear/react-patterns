import { Column } from "../../hooks/types";
import { useColumnFormData } from "../components/use-column-form-data";

export function useAddColumnModal({
  addColumn,
}: {
  addColumn: (column: Column) => Promise<void>;
}) {
  const { columnFormData, handleChangeColumnTitle } = useColumnFormData();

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

  return { columnFormData, handleChangeColumnTitle, handleAddColumn };
}
