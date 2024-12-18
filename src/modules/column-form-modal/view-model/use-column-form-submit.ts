import { Column, ColumnFormData } from "../domain.ts";

export const useColumnFormSubmit = (
  editingColumn: Column | null,
  createColumn: (title: string) => Promise<void>,
  updateColumn: (id: string, title: string, order: number) => Promise<void>,
  onClose: () => void,
) => {
  const submit = ({ columnTitle }: ColumnFormData) => {
    if (editingColumn) {
      updateColumn(editingColumn.id, columnTitle, editingColumn.order);
    } else {
      createColumn(columnTitle);
    }

    onClose();
  };

  return submit;
};
