import { Card, CardFormData } from "../domain.ts";

export const useCardFormSubmit = (
  editingCard: Card | null,
  activeColumnId: string | null,
  createCard: (
    columnId: string,
    title: string,
    description: string,
  ) => Promise<void>,
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => Promise<void>,
  onClose: () => void,
) => {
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
    } else {
      if (!columnId) {
        return;
      }
      createCard(columnId, cardTitle, cardDescription);
    }

    onClose();
  };

  return submit;
};
