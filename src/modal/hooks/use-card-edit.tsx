import { useEffect, useState } from "react";
import type { Card } from "../../shared/types";

export function useCardEdit(activeColumnId: null | string) {
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [cardTitle, setCardTitle] = useState("");
  const [cardDescription, setCardDescription] = useState("");
  const [cardColumnId, setCardColumnId] = useState<string>("");
  const [cardAssign, setCardAssign] = useState<string | null>(null);
  console.log("🎸 ~ useCardEdit ~ cardAssign:", cardAssign);

  useEffect(() => {
    if (editingCard) {
      setCardTitle(editingCard.title);
      setCardDescription(editingCard.description);
      setCardColumnId(editingCard.columnId ?? "");
      setCardAssign(editingCard.assign ?? null);
    } else {
      setCardTitle("");
      setCardDescription("");
      setCardColumnId(activeColumnId || "");
      setCardAssign(null);
    }
  }, [editingCard, activeColumnId]);

  return {
    editingCard,
    setEditingCard,
    cardTitle,
    setCardTitle,
    cardDescription,
    setCardDescription,
    cardColumnId,
    setCardColumnId,
    cardAssign,
    setCardAssign,
  };
}
