import { useEffect } from "react";
import { Column } from "../../hooks/use-columns";
import { useFormData } from "../common/use-form-data";

export function useUpdateColumnForm({
  editingColumn,
  updateColumn,
  onSubmit,
}: {
  editingColumn: Column;
  updateColumn: (id: string, title: string, order: number) => Promise<void>;
  onSubmit?: () => void;
}) {
  const { formData, setFormData, handleChange, resetFormData } = useFormData();

  useEffect(() => {
    if (editingColumn) {
      setFormData({ title: editingColumn.title });
    } else {
      resetFormData();
    }
  }, [editingColumn]);

  const formSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    updateColumn(editingColumn.id, formData.title, editingColumn.order).finally(
      () => {
        resetFormData();
        onSubmit?.();
      },
    );
  };

  return {
    formData,
    handleChange,
    formSubmit,
  };
}
