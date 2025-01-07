import { cardApi } from "../../../services/card";

export const useCreateCard = () => {
  return async (
    id: string,
    columnId: string,
    title: string,
    description: string,
    order: number,
    onSuccess?: () => void,
  ) => {
    const newCard = {
      id,
      columnId,
      title,
      description,
      order,
    };

    try {
      await cardApi.createCard(newCard);
      onSuccess?.();
    } catch (e) {
      console.error(e);
    }
  };
};
