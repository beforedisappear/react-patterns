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
        cardUserId: editingCard.userId ?? null,
      }
    : {
        cardTitle: "",
        cardDescription: "",
        cardColumnId: activeColumnId || "",
        cardUserId: null,
      };
