import { useCardModalContext } from "../components/card-modal-context";

export const useCardModalOpen = () => {
  const { clickAddCard, clickEditCard, isCardModalOpen } =
    useCardModalContext();
  return {
    clickAddCard,
    clickEditCard,
    isCardModalOpen,
  };
};
