import { useState } from "react";

const defaultValues = {
  title: "",
};

export const useColumnFormData = () => {
  const [formData, setFormData] = useState(defaultValues);

  const onChangeFormData = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return {
    formData,
    onChangeFormData,
  };
};
