import { useState } from "react";
import type { Card, Column, User } from "./types";

export function useModal() {
  const [isAddColumnModalOpen, setIsAddColumnModalOpen] = useState(false);
  const [isAddCardModalOpen, setIsAddCardModalOpen] = useState(false);
  const [isEditColumnModalOpen, setIsEditColumnModalOpen] = useState(false);
  const [isEditCardModalOpen, setIsEditCardModalOpen] = useState(false);
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [isEditUserModalOpen, setIsEditUserModalOpen] = useState(false);

  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [editingUser, setEditingUser] = useState<User | null>(null);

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
  const openAddUserModal = () => {
    setIsAddUserModalOpen(true);
  };
  const openEditUserModal = (user: User) => {
    setIsEditUserModalOpen(true);
    setEditingUser(user);
  };

  const closeModal = () => {
    setIsAddColumnModalOpen(false);
    setIsAddCardModalOpen(false);
    setIsAddUserModalOpen(false);

    setIsEditColumnModalOpen(false);
    setIsEditCardModalOpen(false);
    setIsEditUserModalOpen(false);

    setEditingColumn(null);
    setEditingCard(null);
    setEditingUser(null);

    setActiveColumnId(null);
  };

  return {
    isAddColumnModalOpen,
    isAddCardModalOpen,
    isEditColumnModalOpen,
    isEditCardModalOpen,
    isAddUserModalOpen,
    isEditUserModalOpen,
    openAddUserModal,
    openEditUserModal,
    openAddCardModal,
    openAddColumnModal,
    openEditCardModal,
    openEditColumnModal,
    editingColumn,
    editingCard,
    editingUser,
    activeColumnId,
    closeModal,
  };
}
