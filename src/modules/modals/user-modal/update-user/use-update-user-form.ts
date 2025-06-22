import { useEffect } from "react";
import { useFormData } from "../common/use-form-data";
import { type User } from "../../shared/types";

export function useUpdateUserForm({
  editingUser,
  updateUser,
  onSubmit,
}: {
  editingUser: User;
  updateUser: (
    id: string,
    name: string,
    email: string,
    role: string,
  ) => Promise<void>;
  onSubmit?: () => void;
}) {
  const { formData, setFormData, handleChange, resetFormData } = useFormData();

  useEffect(() => {
    if (editingUser) {
      setFormData({
        name: editingUser.name,
        email: editingUser.email,
        role: editingUser.role,
      });
    } else {
      resetFormData();
    }
  }, [editingUser]);

  const cardFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    updateUser(
      editingUser.id,
      formData.name,
      formData.email,
      formData.role,
    ).finally(() => {
      resetFormData();
      onSubmit?.();
    });
  };

  return {
    formData,
    handleChange,
    cardFormSubmit,
  };
}
