import { useUpsertCard } from "@/entities/board";
import { Card, CardFormData } from "../domain.ts";

export const useCardFormSubmit = (
  editingCard: Card | null,
  activeColumnId: string | null,
) => {
  const { createCard, updateCard } = useUpsertCard();

  const submit = (data: CardFormData) => {
    const { cardColumnId, cardTitle, cardDescription } = data;

    const columnId = editingCard ? cardColumnId : activeColumnId;

    if (editingCard) {
      updateCard({
        id: editingCard.id,
        title: cardTitle,
        description: cardDescription,
        columnId: columnId === "" ? null : columnId,
        order: editingCard.order,
      });
      return;
    }

    if (columnId) {
      createCard({
        columnId,
        title: cardTitle,
        description: cardDescription,
      });
    }
  };

  return submit;
};
