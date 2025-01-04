import { useEffect } from "react";
import { useModalCard } from "../Modals/ModalCard/useModalCard";


export const useCardEdit = () => {
  const {editingCard, activeColumnId, setCardTitle, setCardDescription, setCardColumnId} = useModalCard()
  useEffect(() => {
    if (editingCard) {
      setCardTitle(editingCard.title);
      setCardDescription(editingCard.description);
      setCardColumnId(editingCard.columnId ?? "");
    } else {
      setCardTitle("");
      setCardDescription("");
      setCardColumnId(activeColumnId || "");
    }
  }, [editingCard, activeColumnId]);

};
