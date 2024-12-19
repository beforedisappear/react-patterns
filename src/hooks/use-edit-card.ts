import { useState } from "react";
import { Card } from "../types";

export function useEditCard() {
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  return {
    editingCard,
    setEditingCard,
    activeColumnId,
    setActiveColumnId,
  };
}
