import { useFormData } from "../common/use-form-data";

export function useCreateCardForm({
  activeColumnId,
  createCard,
  onSubmit,
}: {
  activeColumnId: string;
  createCard: (
    columnId: string,
    title: string,
    description: string,
  ) => Promise<void>;
  onSubmit?: () => void;
}) {
  const { formData, handleChange, resetFormData } = useFormData();

  const cardFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    createCard(activeColumnId, formData.title, formData.description).finally(
      () => {
        resetFormData();
        onSubmit?.();
      },
    );
  };

  return {
    formData,
    handleChange,
    cardFormSubmit,
  };
}
