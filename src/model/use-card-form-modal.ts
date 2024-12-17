import { FormEventHandler, useEffect, useState } from "react";
import { Card } from "../domain.ts";

type UseCardFormModalProps = {
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => Promise<void>;
  createCard: (
    columnId: string,
    title: string,
    description: string,
  ) => Promise<void>;
};

export const useCardFormModal = ({
  createCard,
  updateCard,
}: UseCardFormModalProps) => {
  const [cardTitle, setCardTitle] = useState("");
  const [cardDescription, setCardDescription] = useState("");
  const [cardColumnId, setCardColumnId] = useState<string>("");

  const [isCardModalOpen, setIsCardModalOpen] = useState(false);

  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  const onSubmit: FormEventHandler = (e) => {
    e.preventDefault();
    const columnId = editingCard ? cardColumnId : activeColumnId;

    if (editingCard) {
      updateCard(
        editingCard.id,
        cardTitle,
        cardDescription,
        columnId === "" ? null : columnId,
        editingCard.order,
      );
    } else {
      if (!columnId) {
        return;
      }
      createCard(columnId, cardTitle, cardDescription);
    }

    setIsCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
    setCardTitle("");
    setCardDescription("");
    setCardColumnId("");
  };

  const onClose = () => {
    setIsCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
  };

  const onCancel = () => {
    setIsCardModalOpen(false);
    setEditingCard(null);
    setActiveColumnId(null);
  };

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

  const handleEditCardModalOpen = (card: Card) => () => {
    setEditingCard(card);
    setIsCardModalOpen(true);
  };

  const handleAddCardModalOpen = (columnId: string) => () => {
    setActiveColumnId(columnId);
    setIsCardModalOpen(true);
  };

  return {
    isCardModalOpen,
    handleEditCardModalOpen,
    handleAddCardModalOpen,
    editingCard,
    onClose,
    onSubmit,
    onCancel,
    cardTitle,
    cardDescription,
    cardColumnId,
    setCardTitle,
    setCardDescription,
    setCardColumnId,
  };
};
