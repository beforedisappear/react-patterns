import { useBoardModal } from "../../hooks/board-modals-context";

export function useCardModalOpen() {
  const context = useBoardModal();

  return {
    editCardClick: context.editCardClick,
    addCardClick: context.addCardClick,
  };
}
