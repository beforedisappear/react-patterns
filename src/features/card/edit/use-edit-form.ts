import { useFormData } from "../../../shared/hooks/use-form-data.ts";

export const useEditCardForm = (
  card: {
    id: string;
    title: string;
    description: string;
    columnId: string | null;
    order: number;
  },
  editCard: (card: {
    id: string;
    title: string;
    description: string;
    columnId: string | null;
    order: number;
  }) => Promise<void>,
  onSubmit?: () => void,
) => {
  const {
    formData,
    handleInputChange,
    resetFormData,
    handleInputChangeByName,
  } = useFormData({
    title: card.title,
    description: card.description,
    columnId: card.columnId,
    order: card.order,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await editCard({
        id: card.id,
        title: formData.title,
        description: formData.description,
        columnId: formData.columnId,
        order: formData.order,
      });
      resetFormData();
      onSubmit?.();
    } catch (e) {
      console.error(e);
    }
  };

  const handleChangeColumn = (id: string) => {
    handleInputChangeByName("columnId", id);
  };

  return {
    formData,
    handleFields: {
      handleChangeColumn,
      handleInputChange,
    },
    handleSubmit,
  };
};
