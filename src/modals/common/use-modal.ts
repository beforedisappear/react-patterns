import { useState } from "react";
import type { Card, Column } from "./types";

export function useModal() {
  const [isAddColumnModalOpen, setIsAddColumnModalOpen] = useState(false);
  const [isAddCardModalOpen, setIsAddCardModalOpen] = useState(false);
  const [isEditColumnModalOpen, setIsEditColumnModalOpen] = useState(false);
  const [isEditCardModalOpen, setIsEditCardModalOpen] = useState(false);

  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [editingCard, setEditingCard] = useState<Card | null>(null);

  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);
  const openAddCardModal = (columnId: string) => {
    setActiveColumnId(columnId);
    setIsAddCardModalOpen(true);
  };
  const openEditCardModal = (card: Card) => {
    setEditingCard(card);
    setIsEditCardModalOpen(true);
  };

  const openAddColumnModal = () => {
    setIsAddColumnModalOpen(true);
  };
  const openEditColumnModal = (column: Column) => {
    setIsEditColumnModalOpen(true);
    setEditingColumn(column);
  };

  const closeModal = () => {
    setIsAddColumnModalOpen(false);
    setIsAddCardModalOpen(false);
    setIsEditColumnModalOpen(false);
    setIsEditCardModalOpen(false);
    setEditingColumn(null);
    setEditingCard(null);
    setActiveColumnId(null);
  };

  return {
    isAddColumnModalOpen,
    isAddCardModalOpen,
    isEditColumnModalOpen,
    isEditCardModalOpen,
    openAddCardModal,
    openAddColumnModal,
    openEditCardModal,
    openEditColumnModal,
    editingColumn,
    editingCard,
    activeColumnId,
    closeModal,
  };
}
