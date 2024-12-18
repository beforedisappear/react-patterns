import { Card, CardFormData } from "../domain.ts";

export const getInitialData = (
  editingCard: Card | null,
  activeColumnId: string | null,
): CardFormData =>
  editingCard
    ? {
        cardTitle: editingCard.title,
        cardDescription: editingCard.description,
        cardColumnId: editingCard.columnId || "",
      }
    : {
        cardTitle: "",
        cardDescription: "",
        cardColumnId: activeColumnId || "",
      };
