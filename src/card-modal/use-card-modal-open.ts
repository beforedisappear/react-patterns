import { useModalsContext } from "../hooks/modals-context";

export function useCardModalOpen() {
  const context = useModalsContext();

  return {
    openCardModal: context.openCreateCardModal,
    editCard: context.openEditCardModal,
  };
}
