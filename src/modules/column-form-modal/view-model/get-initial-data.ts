import { Column, ColumnFormData } from "../domain.ts";

export const getInitialData = (editingColumn: Column | null): ColumnFormData =>
  editingColumn ? { columnTitle: editingColumn.title } : { columnTitle: "" };
