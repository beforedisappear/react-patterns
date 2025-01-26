import { useState } from "react";

const defaultFormData = {
  title: "",
  description: "",
  columnId: "",
};
export const useAddCardForm = () => {
  const [formData, setFormData] = useState(defaultFormData);

  const onChangeFormData = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  return {
    formData,
    onChangeFormData,
  };
};
