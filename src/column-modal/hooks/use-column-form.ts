import { useEffect, useState } from "react";
import { Column } from "../../hooks/use-columns";

export function useColumnForm({
  editingColumn,
  closeColumnModal,
  createColumn,
  updateColumn,
}: {
  editingColumn: Column | null;
  closeColumnModal: () => void;
  createColumn: (title: string) => void;
  updateColumn: (id: string, title: string, order: number) => void;
}) {
  const [formData, setFormData] = useState<Record<string, string>>({
    columnTitle: "",
  });

  useEffect(() => {
    if (editingColumn) {
      setFormData({ columnTitle: editingColumn.title });
    } else {
      setFormData({ columnTitle: "" });
    }
  }, [editingColumn]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const formSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingColumn) {
      updateColumn(editingColumn.id, formData.columnTitle, editingColumn.order);
    } else {
      createColumn(formData.columnTitle);
    }

    closeColumnModal();
    setFormData({ columnTitle: "" });
  };

  return {
    formData,
    handleChange,
    formSubmit,
  };
}
