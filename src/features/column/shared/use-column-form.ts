import { useFormData } from "../../../shared/hooks/use-form-data.ts";

export const useColumnForm = () => {
  const { formData, resetFormData, handleInputChange } = useFormData({
    title: "",
  });

  return {
    formData,
    resetFormData,
    handleInputChange,
  };
};
