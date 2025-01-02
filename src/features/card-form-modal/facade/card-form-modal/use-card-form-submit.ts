import { useUpsertCard } from "@/entities/board";

import { Card, CardFormData } from "../../domain";

export const useCardFormSubmit = (
  editingCard: Card | null,
  activeColumnId: string | null,
) => {
  const { createCard, updateCard } = useUpsertCard();

  const submit = (data: CardFormData) => {
    const { cardColumnId, cardTitle, cardDescription, cardUserId } = data;

    const columnId = editingCard ? cardColumnId : activeColumnId;

    if (editingCard) {
      updateCard({
        id: editingCard.id,
        title: cardTitle,
        description: cardDescription,
        columnId: columnId === "" ? null : columnId,
        order: editingCard.order,
        userId: cardUserId,
      });
      return;
    }

    if (columnId) {
      createCard({
        columnId,
        title: cardTitle,
        description: cardDescription,
        userId: cardUserId,
      });
    }
  };

  return submit;
};
