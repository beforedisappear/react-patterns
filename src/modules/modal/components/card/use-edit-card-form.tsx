import { type ChangeEvent, type Dispatch, type SetStateAction } from "react";

import { useCardEdit } from "../../hooks/use-card-edit";

export function useEditCardForm({
  setActiveColumnId,
  setIsEditCardModalOpen,
  cardEdit: {
    editingCard,
    setEditingCard,
    cardTitle,
    setCardTitle,
    cardDescription,
    setCardDescription,
    cardColumnId,
    setCardColumnId,
    cardAssign,
    setCardAssign,
  },
}: {
  setActiveColumnId: Dispatch<SetStateAction<string | null>>;
  setIsEditCardModalOpen: Dispatch<SetStateAction<boolean>>;
  cardEdit: ReturnType<typeof useCardEdit>;
}) {
  const onSubmitCard = (
    updateCard: (
      id: string,
      title: string,
      description: string,
      columnId: string | null,
      order: number,
      assign: string | null,
    ) => Promise<void>,
  ) => {
    if (editingCard) {
      updateCard(
        editingCard.id,
        cardTitle,
        cardDescription,
        cardColumnId === "" ? null : cardColumnId,
        editingCard.order,
        cardAssign,
      );
    }

    setIsEditCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
    setCardTitle("");
    setCardDescription("");
    setCardColumnId("");
    setCardAssign(null);
  };

  const changeCardTitle = (e: ChangeEvent<HTMLInputElement>) =>
    setCardTitle(e.target.value);

  const changeCardDescription = (e: ChangeEvent<HTMLTextAreaElement>) =>
    setCardDescription(e.target.value);

  const changeCardColumnId = (e: ChangeEvent<HTMLSelectElement>) =>
    setCardColumnId(e.target.value);

  const changeCardAssign = (userId: string) => {
    setCardAssign(userId);
  };

  return {
    onSubmitCard,
    changeCardTitle,
    changeCardDescription,
    changeCardColumnId,
    changeCardAssign,
  };
}
