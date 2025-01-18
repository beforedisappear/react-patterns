import { useModalContext } from "./modal-context";

export function useModalOpen() {
  const context = useModalContext();

  return {
    openAddCardModal: context.openAddCardModal,
    openAddColumnModal: context.openAddColumnModal,
    openEditCardModal: context.openEditCardModal,
    openEditColumnModal: context.openEditColumnModal,
  };
}
