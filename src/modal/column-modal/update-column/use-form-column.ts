import { useEffect, useState } from "react";
import { Column } from "../../../hooks/use-columns";

const DEFAULT_FORM_DATA = {
  title: "",
} as Omit<Column, "id" | "order">;

export const useFormColumn = ({
  updateColumn,
  editingColumn,
}: {
  editingColumn: Column | null;
  updateColumn: (id: string, title: string, order: number) => void;
}) => {
  const [formData, setFormData] = useState(DEFAULT_FORM_DATA);

  useEffect(() => {
    if (editingColumn) {
      setFormData({ title: editingColumn.title });
    }
  }, [editingColumn]);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetColumnForm = () => setFormData(DEFAULT_FORM_DATA);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingColumn) return;
    updateColumn(editingColumn.id, formData.title, editingColumn.order);
    resetColumnForm();
  };

  return {
    columnFormData: formData,
    handleColumnSubmit: handleSubmit,
    handleInputColumnChange: handleInputChange,
  };
};
