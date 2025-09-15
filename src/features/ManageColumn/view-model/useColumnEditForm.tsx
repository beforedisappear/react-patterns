import { useState } from "react";
import type { Column } from "@/kernel/board";

interface UseColumnEditFormProps {
  editingColumn: Column | null;
}

const initialFormValues = {
  title: "",
};

export const useColumnEditForm = (args: UseColumnEditFormProps) => {
  const { editingColumn } = args;

  const [formValues, setFormValues] = useState({});

  const defaultFormValues = {
    title: editingColumn?.title || "",
  };

  const formData = {
    ...initialFormValues,
    ...defaultFormValues,
    ...formValues,
  };

  const handleColumnTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormValues({ ...formValues, title: e.target.value });
  };

  const resetForm = () => {
    setFormValues({ ...initialFormValues, ...defaultFormValues });
  };

  const clearFormValues = () => {
    setFormValues({});
  };

  return { formData, handleColumnTitleChange, resetForm, clearFormValues };
};
