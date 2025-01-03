import { useEffect, useState } from "react";

interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

export const useCardEdit = () => {
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);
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
    setEditingCard,
    setActiveColumnId,
    cardTitle,
    cardDescription,
    cardColumnId,
    editingCard,
    activeColumnId,
    setCardTitle,
    setCardDescription,
    setCardColumnId,
  };
};
