import { useState, useEffect } from "react";
import type { Card } from "@/kernel/board";

interface UseEditCardFormProps {
  editingCard: Card | null;
}

export const useEditCardForm = ({ editingCard }: UseEditCardFormProps) => {
  const [cardTitle, setCardTitle] = useState(editingCard?.title || "");
  const [cardDescription, setCardDescription] = useState(
    editingCard?.description || "",
  );
  const [cardColumnId, setCardColumnId] = useState(editingCard?.columnId || "");
  const [cardAssigneeId, setCardAssigneeId] = useState(
    editingCard?.assigneeId || "",
  );

  useEffect(() => {
    setCardTitle(editingCard?.title || "");
    setCardDescription(editingCard?.description || "");
    setCardColumnId(editingCard?.columnId || "");
    setCardAssigneeId(editingCard?.assigneeId || "");
  }, [editingCard]);

  const handleCardTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardTitle(e.target.value);
  };

  const handleCardDescriptionChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    setCardDescription(e.target.value);
  };

  const handleCardColumnIdChange = (
    e: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    setCardColumnId(e.target.value);
  };

  const handleCardAssigneeIdChange = (assigneeId: string) => {
    setCardAssigneeId(assigneeId);
  };

  const resetForm = () => {
    setCardTitle("");
    setCardDescription("");
    setCardColumnId("");
    setCardAssigneeId("");
  };

  return {
    cardTitle,
    handleCardTitleChange,
    cardDescription,
    handleCardDescriptionChange,
    cardColumnId,
    handleCardColumnIdChange,
    cardAssigneeId,
    handleCardAssigneeIdChange,
    resetForm,
  };
};
