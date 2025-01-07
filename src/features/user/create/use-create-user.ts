import { useFormData } from "../../../shared/hooks/use-form-data.ts";
import { userApi } from "../../../services/user";
import { FormEvent } from "react";

const defaultValues = {
  name: "",
  email: "",
  role: "",
};

export const useCreateUser = (onSubmit?: () => void) => {
  const { formData, handleInputChange, resetFormData } =
    useFormData(defaultValues);

  const handleSubmit = async (e: FormEvent) => {
    try {
      e.preventDefault();
      await userApi.createUser(formData);
      onSubmit?.();
      resetFormData();
    } catch (e) {
      console.error(e);
    }
  };

  return {
    formData,
    resetFormData,
    handleInputChange,
    handleSubmit,
  };
};
