import { useState } from "react";

export const useAddCardForm = () => {
  const [cardTitle, setCardTitle] = useState("");
  const [cardAssigneeId, setCardAssigneeId] = useState("");
  const [cardDescription, setCardDescription] = useState("");

  const handleCardTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardTitle(e.target.value);
  };

  const handleCardDescriptionChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    setCardDescription(e.target.value);
  };

  const handleCardAssigneeIdChange = (assigneeId: string) => {
    setCardAssigneeId(assigneeId);
  };

  const resetForm = () => {
    setCardTitle("");
    setCardDescription("");
    setCardAssigneeId("");
  };

  return {
    cardTitle,
    cardAssigneeId,
    handleCardAssigneeIdChange,
    handleCardTitleChange,
    cardDescription,
    handleCardDescriptionChange,
    resetForm,
  };
};
