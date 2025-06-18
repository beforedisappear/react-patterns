import { Card } from "../../interfaces";
import { useModalState, useSetCard } from "./editCardModalStore";

export const useEditCardModal = () => {
  const { openModal } = useModalState();
  const setCard = useSetCard();

  return {
    editCard: (card: Card) => {
      setCard(card);

      openModal();
    },
  };
};
