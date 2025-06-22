import { useFormData } from "../common/use-form-data";

export function useCreateUserForm({
  createUser,
  onSubmit,
}: {
  createUser: (name: string, email: string, role: string) => Promise<void>;
  onSubmit?: () => void;
}) {
  const { formData, handleChange, resetFormData } = useFormData();

  const cardFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    createUser(formData.name, formData.email, formData.role).finally(() => {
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
