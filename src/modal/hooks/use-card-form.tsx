import { type ChangeEvent, type Dispatch, type SetStateAction } from "react";

import { useCardEdit } from "./use-card-edit";

export function useCardForm({
  activeColumnId,
  setActiveColumnId,
  setIsCardModalOpen,
  cardEdit: {
    editingCard,
    setEditingCard,
    cardTitle,
    setCardTitle,
    cardDescription,
    setCardDescription,
    cardColumnId,
    setCardColumnId,
  },
}: {
  activeColumnId: null | string;
  setActiveColumnId: Dispatch<SetStateAction<string | null>>;
  setIsCardModalOpen: Dispatch<SetStateAction<boolean>>;
  cardEdit: ReturnType<typeof useCardEdit>;
}) {
  const onSubmitCard = (
    updateCard: (
      id: string,
      title: string,
      description: string,
      columnId: string | null,
      order: number,
    ) => Promise<void>,
    createCard: (
      columnId: string,
      title: string,
      description: string,
    ) => Promise<void>,
  ) => {
    const columnId = editingCard ? cardColumnId : activeColumnId;

    if (editingCard) {
      updateCard(
        editingCard.id,
        cardTitle,
        cardDescription,
        columnId === "" ? null : columnId,
        editingCard.order,
      );
    } else {
      if (!columnId) {
        return;
      }
      createCard(columnId, cardTitle, cardDescription);
    }

    setIsCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
    setCardTitle("");
    setCardDescription("");
    setCardColumnId("");
  };

  const changeCardTitle = (e: ChangeEvent<HTMLInputElement>) =>
    setCardTitle(e.target.value);

  const changeCardDescription = (e: ChangeEvent<HTMLTextAreaElement>) =>
    setCardDescription(e.target.value);

  const changeCardColumnId = (e: ChangeEvent<HTMLSelectElement>) =>
    setCardColumnId(e.target.value);

  return {
    onSubmitCard,
    changeCardTitle,
    changeCardDescription,
    changeCardColumnId,
  };
}
