import { useCallback } from "react";
import { useModalCard } from "./useModalCard";

export const useHandleSubmitCreate = (
  createCard: (id: string, title: string, description: string) => Promise<void>,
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
    activeColumnId,
  } = useModalCard();

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!activeColumnId) {
        return;
      }
      createCard(activeColumnId, cardTitle, cardDescription);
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
      activeColumnId,
      createCard,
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
