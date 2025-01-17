import { useState } from "react";
import { Card } from "../../hooks/use-cards";
import { Column } from "../../hooks/use-columns";

export const useModal = () => {
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);

  const [editingCard, setEditingCard] = useState<Card | null>(null);

  const editCardClick = (card: Card) => {
    setEditingCard(card);
    setIsCardModalOpen(true);
  };

  const addCardClick = (columnId: string) => {
    setActiveColumnId(columnId);
    setIsCardModalOpen(true);
  };

  const addColumnClick = () => setIsColumnModalOpen(true);

  const editColumnClick = (column: Column) => {
    setEditingColumn(column);
    setIsColumnModalOpen(true);
  };

  const closeCardModal = () => {
    setIsCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
  };

  const closeColumnModal = () => {
    setIsColumnModalOpen(false);
    setEditingColumn(null);
  };

  return {
    editingCard,
    addCardClick,
    editCardClick,
    addColumnClick,
    editColumnClick,
    closeCardModal,
    closeColumnModal,
    isCardModalOpen,
    activeColumnId,
    editingColumn,
    isColumnModalOpen,
  };
};
