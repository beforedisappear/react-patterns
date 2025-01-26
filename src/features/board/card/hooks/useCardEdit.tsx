import { useModalCard } from "@/features/manage-board/modalCard/hooks/useModalCard";
import { useEffect } from "react";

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
