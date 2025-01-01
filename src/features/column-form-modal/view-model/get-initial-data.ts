import { Column, ColumnFormData } from "../domain";

export const getInitialData = (editingColumn: Column | null): ColumnFormData =>
  editingColumn ? { columnTitle: editingColumn.title } : { columnTitle: "" };
