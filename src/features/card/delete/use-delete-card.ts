import { cardApi } from "../../../entities/card";

export const useDeleteCard = () => {
  return async (id: string, onSuccess?: () => void) => {
    try {
      await cardApi.deleteCard(id);
      onSuccess?.();
    } catch (e) {
      console.error(e);
    }
  };
};
