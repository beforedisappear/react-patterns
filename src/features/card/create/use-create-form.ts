import { useFormData } from "../../../shared/hooks/use-form-data.ts";

const defaultValues = {
  title: "",
  description: "",
};

export const useCreateCardForm = (
  columnId: string,
  order: number,
  createCard: (
    id: string,
    columnId: string,
    title: string,
    description: string,
    order: number,
  ) => Promise<void>,
  onSubmit?: () => void,
) => {
  const { formData, handleInputChange, resetFormData } =
    useFormData(defaultValues);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createCard(
        crypto.randomUUID() as string,
        columnId,
        formData.title,
        formData.description,
        order,
      );
      resetFormData();
      onSubmit?.();
    } catch (e) {
      console.error(e);
    }
  };

  return {
    formData,
    handleInputChange,
    handleSubmit,
  };
};
