import { deleteApiCard } from "@/kernel/api";
import { useBoardStore } from "../board-store";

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
