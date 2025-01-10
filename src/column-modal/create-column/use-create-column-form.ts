import { useFormData } from "../common/use-form-data";

export function useCreateColumnForm({
  createColumn,
  onSubmit,
}: {
  createColumn: (title: string) => Promise<void>;
  onSubmit?: () => void;
}) {
  const { formData, handleChange, resetFormData } = useFormData();

  const formSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createColumn(formData.title).finally(() => {
      resetFormData();
      onSubmit?.();
    });
  };

  return {
    formData,
    handleChange,
    formSubmit,
  };
}
