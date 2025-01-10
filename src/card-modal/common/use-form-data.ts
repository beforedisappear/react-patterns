import { useState } from "react";
import { Card } from "../../hooks/use-cards";

export type FormElement =
  | HTMLInputElement
  | HTMLTextAreaElement
  | HTMLSelectElement;
type FormData = Omit<Card, "id" | "order">;

const defaultFormData: FormData = {
  title: "",
  description: "",
  columnId: "",
};

export function useFormData() {
  const [formData, setFormData] = useState<FormData>(defaultFormData);

  const handleChange = (e: React.ChangeEvent<FormElement>) => {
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
