import { useEffect, useState } from "react";
import { Card, CreateCardFn, UpdateCardFn } from "./use-cards";

export function useCardModal(
  createCard: CreateCardFn,
  updateCard: UpdateCardFn,
): {
  isCardModalOpen: boolean;
  editingCard: Card | null;
  cardTitle: string;
  cardDescription: string;
  cardColumnId: string;
  setIsCardModalOpen: (value: boolean) => void;
  setActiveColumnId: (value: string | null) => void;
  setEditingCard: (value: Card | null) => void;
  setCardTitle: (value: string) => void;
  setCardDescription: (value: string) => void;
  setCardColumnId: (value: string) => void;
  handleSubmitCardModalForm: (e: React.FormEvent<HTMLFormElement>) => void;
} {
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);

  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  const [editingCard, setEditingCard] = useState<Card | null>(null);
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

  const handleSubmitCardModalForm = (e: React.FormEvent<HTMLFormElement>) => {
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

  return {
    setIsCardModalOpen,
    isCardModalOpen,
    editingCard,
    cardTitle,
    cardDescription,
    cardColumnId,
    setActiveColumnId,
    setEditingCard,
    setCardTitle,
    setCardDescription,
    setCardColumnId,
    handleSubmitCardModalForm,
  };
}
