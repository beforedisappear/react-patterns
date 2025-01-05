import { useState } from "react";

export const useFormData = <T>(defaultFormData: T) => {
  const [formData, setFormData] = useState(defaultFormData);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleInputChangeByName = (name: string, value: unknown) => {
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
    handleInputChange,
    resetFormData,
    handleInputChangeByName,
  };
};
