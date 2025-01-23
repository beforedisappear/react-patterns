import { useCallback } from "react";
import { useModalCard } from "./useModalCard";

export const useHandleSubmitCreate = (
  createCard: (id: string, title: string, description: string) => Promise<void>,
) => {
  const {
    editingCard,
    toggleCardModal,
    updateEditingCard,
    updateActiveColumnId,
    updateCardTitle,
    updateCardDescription,
    updateCardColumnId,
    cardTitle,
    cardDescription,
    activeColumnId,
  } = useModalCard();

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!activeColumnId) {
        return;
      }
      createCard(activeColumnId, cardTitle, cardDescription);
      toggleCardModal(false);
      updateEditingCard(null);
      updateActiveColumnId(null);
      updateCardTitle("");
      updateCardDescription("");
      updateCardColumnId("");
    },
    [
      editingCard,
      cardTitle,
      cardDescription,
      activeColumnId,
      createCard,
      toggleCardModal,
      updateEditingCard,
      updateActiveColumnId,
      updateCardTitle,
      updateCardDescription,
      updateCardColumnId,
    ],
  );

  return handleSubmit;
};
