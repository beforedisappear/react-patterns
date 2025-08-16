import { useState, useEffect } from "react";
import type { Card } from "@/interfaces/board";

interface UseCardFormProps {
  editingCard: Card | null;
  activeColumnId: string | null;
}

/**
 * @deprecated
 */
export const useCardForm = ({
  editingCard,
  activeColumnId,
}: UseCardFormProps) => {
  const [cardTitle, setCardTitle] = useState("");
  const [cardDescription, setCardDescription] = useState("");
  const [cardColumnId, setCardColumnId] = useState<string>("");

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

  return {
    cardTitle,
    setCardTitle,
    cardDescription,
    setCardDescription,
    cardColumnId,
    setCardColumnId,
  };
};
