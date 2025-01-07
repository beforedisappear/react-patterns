import { useCardModalContext } from "./components/card-modal-context";

export function useCardModalOpen() {
  const context = useCardModalContext();

  return {
    openCardModal: context.openCardModal,
    editCard: context.editCard,
  };
}
