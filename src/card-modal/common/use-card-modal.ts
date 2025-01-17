import { useState } from "react";
import { Card } from "../../hooks/use-cards";

export function useCardModal() {
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const openCreateModal = (columnId: string) => {
    setActiveColumnId(columnId);
    setIsCreateModalOpen(true);
  };

  const closeCreateModal = () => {
    setActiveColumnId(null);
    setIsCreateModalOpen(false);
  };

  const openEditModal = (card: Card) => {
    setEditingCard(card);
    setIsEditModalOpen(true);
  };
  const closeEditModal = () => {
    setEditingCard(null);
    setIsEditModalOpen(false);
  };

  return {
    editingCard,
    activeColumnId,
    isCreateModalOpen,
    isEditModalOpen,
    openCreateModal,
    closeCreateModal,
    openEditModal,
    closeEditModal,
  };
}
