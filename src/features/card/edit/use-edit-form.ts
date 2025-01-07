import { useFormData } from "../../../shared/hooks/use-form-data.ts";
import { User } from "../../../services/user";
import { Card } from "../../../services/card";

export const useEditCardForm = (
  card: Card,
  editCard: (card: Card) => Promise<void>,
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
    performerId: card.performerId,
  });

  console.log("card id edit form", card);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await editCard({
        id: card.id,
        ...formData,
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

  const handleChangeUser = (user: User) => {
    handleInputChangeByName("performerId", user.id);
  };

  return {
    formData,
    handleFields: {
      handleChangeColumn,
      handleInputChange,
      handleChangeUser,
    },
    handleSubmit,
    resetFormData,
  };
};
