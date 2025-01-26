import { useBoardModalContext } from "./use-board-modal-context.tsx";

export const useCardModalOpen = () => {
  const context = useBoardModalContext();

  return {
    onAddCard: context.onAddCard,
    onEditCard: context.onEditCard,
  };
};
