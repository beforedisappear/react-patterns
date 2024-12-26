import { deleteApiCard } from "@/kernel/api.ts";
import { useBoardStore } from "../store";

export const useDeleteCard = () => {
  const removeCardById = useBoardStore(({ removeCardById }) => removeCardById);

  const deleteCard = async (cardId: string) => {
    await deleteApiCard(cardId);
    removeCardById(cardId);
  };

  return {
    deleteCard,
    handleDeleteCard: (cardId: string) => () => deleteCard(cardId),
  };
};
