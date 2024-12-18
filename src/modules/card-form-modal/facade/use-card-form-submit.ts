import { useStore } from "../../../shared/store";
import { useUpsertCard } from "../../../entities/board";
import { Card, CardFormData } from "../domain.ts";

export const useCardFormSubmit = (
  editingCard: Card | null,
  activeColumnId: string | null,
) => {
  const store = useStore();
  const { createCard, updateCard } = useUpsertCard(store);

  const submit = (data: CardFormData) => {
    const { cardColumnId, cardTitle, cardDescription } = data;

    const columnId = editingCard ? cardColumnId : activeColumnId;

    if (editingCard) {
      updateCard(
        editingCard.id,
        cardTitle,
        cardDescription,
        columnId === "" ? null : columnId,
        editingCard.order,
      );
      return;
    }

    if (columnId) {
      createCard(columnId, cardTitle, cardDescription);
    }
  };

  return submit;
};
