import { useCardModalContext } from "./card-modal-context";

export const useCardModalOpen = () => {
  const { clickAddCard, clickEditCard, isCardModalOpen, idOpenedModal } =
    useCardModalContext();
  return {
    clickAddCard,
    clickEditCard,
    isCardModalOpen,
    idOpenedModal,
  };
};
