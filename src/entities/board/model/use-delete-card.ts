import { Store } from "../../../shared/store";
import { deleteApiCard } from "../api.ts";

export const useDeleteCard = ({ setCards, cards }: Store) => {
  const deleteCard = async (cardId: string) => {
    await deleteApiCard(cardId);
    setCards(cards.filter((card) => card.id !== cardId));
  };

  return {
    deleteCard,
    handleDeleteCard: (cardId: string) => () => deleteCard(cardId),
  };
};
