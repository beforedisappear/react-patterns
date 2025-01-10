import { useCardModalContext } from "./common/card-modal-context";

export function useCardModalOpen() {
  const context = useCardModalContext();

  return {
    openCardModal: context.openCardModal,
    editCard: context.editCard,
  };
}
