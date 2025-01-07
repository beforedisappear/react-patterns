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
  const [formData, setFormData] = useState<Omit<Column, "id" | "order">>({
    title: "",
  });

  useEffect(() => {
    if (editingColumn) {
      setFormData({ title: editingColumn.title });
    } else {
      setFormData({ title: "" });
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
      updateColumn(editingColumn.id, formData.title, editingColumn.order);
    } else {
      createColumn(formData.title);
    }

    closeColumnModal();
    setFormData({ title: "" });
  };

  const isEdit = editingColumn !== null;

  return {
    isEdit,
    formData,
    handleChange,
    formSubmit,
  };
}
