import { useState } from "react";
import { Card } from "../../../types";

export const useCardModal = () => {
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  return {
    isCardModalOpen,
    editingCard,
    activeColumnId,
    setIsCardModalOpen,
    setEditingCard,
    setActiveColumnId,
  };
};
