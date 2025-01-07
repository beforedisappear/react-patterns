import { useFormData } from "../../../shared/hooks/use-form-data.ts";
import { User, userApi } from "../../../services/user";
import { FormEvent } from "react";

export const useEditUser = (user: User, onSubmit?: () => void) => {
  const { formData, handleInputChange, resetFormData } = useFormData({
    name: user.name,
    email: user.email,
    role: user.role,
  });

  const handleSubmit = async (e: FormEvent) => {
    try {
      e.preventDefault();
      await userApi.updateUser({ id: user.id, ...formData });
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
