import { useBoardModal } from "../../hooks/board-modals-context";

export function useColumnModalOpen() {
  const context = useBoardModal();

  return {
    addColumnClick: context.addColumnClick,
    editColumnClick: context.editColumnClick,
  };
}
