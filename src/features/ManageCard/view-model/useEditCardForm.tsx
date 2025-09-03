import { useState } from "react";
import type { Card } from "@/kernel/board";

interface Args {
  editingCard: Card | null;
}

const initialFormValues = {
  title: "",
  description: "",
  columnId: "",
  assigneeId: "",
};

export const useEditCardForm = ({ editingCard }: Args) => {
  const [formValues, setFormValues] = useState({});

  const defaultFormValues = {
    title: editingCard?.title || "",
    description: editingCard?.description || "",
    columnId: editingCard?.columnId || "",
    assigneeId: editingCard?.assigneeId || "",
  };

  const formData = {
    ...initialFormValues, // базовые значения
    ...defaultFormValues, // значения по умолчанию
    ...formValues, // значения из формы
  };

  const handleCardTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormValues({ ...formValues, title: e.target.value });
  };

  const handleCardDescriptionChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    setFormValues({ ...formValues, description: e.target.value });
  };

  const handleCardColumnIdChange = (
    e: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    setFormValues({ ...formValues, columnId: e.target.value });
  };

  const handleCardAssigneeIdChange = (assigneeId: string) => {
    setFormValues({ ...formValues, assigneeId });
  };

  const resetForm = () => {
    setFormValues({ ...initialFormValues, ...defaultFormValues });
  };

  const clearFormValues = () => {
    setFormValues({});
  };

  return {
    formData,
    handleCardTitleChange,
    handleCardDescriptionChange,
    handleCardColumnIdChange,
    handleCardAssigneeIdChange,
    resetForm,
    clearFormValues,
  };
};
