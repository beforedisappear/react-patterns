import { ChangeEventHandler, useCallback, useState } from "react";
import { Column } from "../../hooks/types";

export function useColumnFormData() {
  const [columnFormData, setColumnFormData] = useState<Column | null>(null);

  const handleChangeColumnTitle: ChangeEventHandler<HTMLInputElement> = (e) => {
    setColumnFormData((prev) => ({ ...prev!, title: e.target.value }));
  };

  const handleSetColumnData = useCallback((column: Column | null) => {
    setColumnFormData(column);
  }, []);

  return { columnFormData, handleChangeColumnTitle, handleSetColumnData };
}
