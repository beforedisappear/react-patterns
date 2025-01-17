import { useEffect, useState } from "react";
import { Column } from "../../hooks/use-columns";

const DEFAULT_FORM_DATA = {
  title: "",
} as Omit<Column, "id" | "order">;

export const useFormColumn = ({
  updateColumn,
  createColumn,
  editingColumn,
}: {
  editingColumn: Column | null;
  createColumn: (title: string) => void;
  updateColumn: (id: string, title: string, order: number) => void;
}) => {
  const [formData, setFormData] = useState(DEFAULT_FORM_DATA);

  useEffect(() => {
    if (editingColumn) {
      setFormData({ title: editingColumn.title });
    } else {
      setFormData({ title: "editingColumn.title" });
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
    if (editingColumn) {
      updateColumn(editingColumn.id, formData.title, editingColumn.order);
    } else {
      createColumn(formData.title);
    }
    resetColumnForm();
  };

  return {
    columnFormData: formData,
    handleColumnSubmit: handleSubmit,
    handleInputColumnChange: handleInputChange,
  };
};
