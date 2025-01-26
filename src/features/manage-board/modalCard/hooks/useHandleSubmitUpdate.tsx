import { useCallback } from "react";
import { useModalCard } from "./useModalCard";

export const useHandleSubmitUpdate = (
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => Promise<void>,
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
    cardColumnId,
  } = useModalCard();

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (editingCard) {
        await updateCard(
          editingCard.id,
          cardTitle,
          cardDescription,
          cardColumnId === "" ? null : cardColumnId,
          editingCard.order,
        );
      }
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
      cardColumnId,
      updateCard,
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
