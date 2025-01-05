import { cardApi } from "../../../entities/card";

export const useEditCard = () => {
  return async (
    editCard: {
      id: string;
      title: string;
      description: string;
      columnId: string | null;
      order: number;
    },
    onSuccess?: () => void,
  ) => {
    try {
      await cardApi.editCard(editCard.id, editCard);
      onSuccess?.();
    } catch (e) {
      console.error(e);
    }
  };
};
