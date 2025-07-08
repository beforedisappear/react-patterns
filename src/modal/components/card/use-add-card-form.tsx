import { type ChangeEvent, type Dispatch, type SetStateAction } from "react";

import { useCardEdit } from "../../hooks/use-card-edit";

export function useAddCardForm({
  activeColumnId,
  setActiveColumnId,
  setIsCreateCardModalOpen,
  cardEdit: {
    cardTitle,
    setCardTitle,
    cardDescription,
    setCardDescription,
    setEditingCard,
    setCardColumnId,
    setCardAssign,
    cardAssign,
  },
}: {
  activeColumnId: null | string;
  setActiveColumnId: Dispatch<SetStateAction<string | null>>;
  setIsCreateCardModalOpen: Dispatch<SetStateAction<boolean>>;
  cardEdit: ReturnType<typeof useCardEdit>;
}) {
  const onSubmitCard = (
    createCard: (
      columnId: string,
      title: string,
      description: string,
      assign?: string,
    ) => Promise<void>,
  ) => {
    if (!activeColumnId) {
      return;
    }

    createCard(
      activeColumnId,
      cardTitle,
      cardDescription,
      cardAssign || undefined,
    );

    setIsCreateCardModalOpen(false);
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
    setCardAssign(userId || null);
  };

  return {
    onSubmitCard,
    changeCardTitle,
    changeCardDescription,
    changeCardColumnId,
    changeCardAssign,
  };
}
