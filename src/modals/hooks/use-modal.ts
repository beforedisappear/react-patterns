import { useState } from "react";
import type { Card, Column } from "../types";

export function useModal() {
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);

  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [editingCard, setEditingCard] = useState<Card | null>(null);

  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);
  const openCardModal = (card: Card | null, columnId: string | null) => {
    setEditingCard(card);
    setActiveColumnId(columnId);
    setIsCardModalOpen(true);
  };

  const openColumnModal = (column: Column | null) => {
    setIsColumnModalOpen(true);
    setEditingColumn(column);
  };

  const closeModal = () => {
    setIsColumnModalOpen(false);
    setIsCardModalOpen(false);
    setEditingColumn(null);
    setEditingCard(null);
    setActiveColumnId(null);
  };

  const isEditColumn = !!editingColumn;
  const isEditCard = !!editingCard;

  return {
    isColumnModalOpen,
    isCardModalOpen,
    editingColumn,
    editingCard,
    activeColumnId,
    openCardModal,
    openColumnModal,
    closeModal,
    isEditColumn,
    isEditCard,
  };
}
