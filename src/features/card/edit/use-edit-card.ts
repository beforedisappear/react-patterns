import { Card, cardApi } from "../../../services/card";

export const useEditCard = () => {
  return async (editCard: Card, onSuccess?: () => void) => {
    try {
      await cardApi.editCard(editCard.id, editCard);
      onSuccess?.();
    } catch (e) {
      console.error(e);
    }
  };
};
