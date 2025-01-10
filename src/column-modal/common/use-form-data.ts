import { useState } from "react";
import { Column } from "../../hooks/use-columns";

const defaultFormData = {
  title: "",
};

export function useFormData() {
  const [formData, setFormData] =
    useState<Omit<Column, "id" | "order">>(defaultFormData);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetFormData = () => {
    setFormData(defaultFormData);
  };

  return {
    formData,
    setFormData,
    handleChange,
    resetFormData,
  };
}
