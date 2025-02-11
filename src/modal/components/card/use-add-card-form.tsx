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
    ) => Promise<void>,
  ) => {
    if (!activeColumnId) {
      return;
    }

    createCard(activeColumnId, cardTitle, cardDescription);

    setIsCreateCardModalOpen(false);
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
