import { useEffect } from "react";
import { useModalCard } from "@/modals/modalCard/hooks/useModalCard";

export const useCardEdit = () => {
  const {
    editingCard,
    activeColumnId,
    updateCardTitle,
    updateCardDescription,
    updateCardColumnId,
  } = useModalCard();
  useEffect(() => {
    if (editingCard) {
      updateCardTitle(editingCard.title);
      updateCardDescription(editingCard.description);
      updateCardColumnId(editingCard.columnId ?? "");
    } else {
      updateCardTitle("");
      updateCardDescription("");
      updateCardColumnId(activeColumnId || "");
    }
  }, [editingCard, activeColumnId]);
};
