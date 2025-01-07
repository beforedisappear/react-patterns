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
    setIsCardModalOpen,
    setEditingCard,
    setActiveColumnId,
    setCardTitle,
    setCardDescription,
    setCardColumnId,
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
      setIsCardModalOpen(false);
      setEditingCard(null);
      setActiveColumnId(null);
      setCardTitle("");
      setCardDescription("");
      setCardColumnId("");
    },
    [
      editingCard,
      cardTitle,
      cardDescription,
      cardColumnId,
      updateCard,
      setIsCardModalOpen,
      setEditingCard,
      setActiveColumnId,
      setCardTitle,
      setCardDescription,
      setCardColumnId,
    ],
  );

  return handleSubmit;
};
