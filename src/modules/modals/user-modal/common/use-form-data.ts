import { type User } from "../../shared/types";
import { useState } from "react";

type FormData = Omit<User, "id">;

const defaultFormData: FormData = {
  name: "",
  email: "",
  role: "",
};

export function useFormData() {
  const [formData, setFormData] = useState<FormData>(defaultFormData);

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
