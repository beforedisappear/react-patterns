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
  const [columnTitle, setColumnTitle] = useState("");

  useEffect(() => {
    if (editingColumn) {
      setColumnTitle(editingColumn.title);
    } else {
      setColumnTitle("");
    }
  }, [editingColumn]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setColumnTitle(e.target.value);
  };

  const formSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingColumn) {
      updateColumn(editingColumn.id, columnTitle, editingColumn.order);
    } else {
      createColumn(columnTitle);
    }

    closeColumnModal();
    setColumnTitle("");
  };

  return {
    formData: {
      columnTitle,
    },
    handleChange,
    formSubmit,
  };
}
