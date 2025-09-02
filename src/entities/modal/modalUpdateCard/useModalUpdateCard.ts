import { useEffect, useState } from "react";
import { ICard } from "@/shared/types.ts";

const useModalsUpdateCard = (
  {
    onModalClose,
    activeColumnId,
    updateCard,
    editingCard,
    cardColumnId,
  }:
  {
    onModalClose: () => void;
    activeColumnId: string | null;
    updateCard: (
      card: ICard,
    ) => Promise<void>;
    editingCard: ICard | null
    cardColumnId: string
  }
) => {
  const cardTitleState = useState("");
  const [cardTitle, setCardTitle] = cardTitleState;
  const cardDescriptionState = useState("");
  const [cardDescription, setCardDescription] = cardDescriptionState;

  const resetModal = () => {
    setCardTitle("");
    setCardDescription("");
  }

  const submitCard = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const columnId = editingCard ? cardColumnId : activeColumnId;

    if (editingCard) {
      updateCard(
        {
          id: editingCard.id,
          title: cardTitle,
          description: cardDescription,
          columnId: columnId === "" ? null : columnId,
          order: editingCard.order,
          selectedUserId: null,
        }
      );
    }

    resetModal();
    onModalClose()
  };

  useEffect(() => {
    resetModal();
  }, [activeColumnId]);

  useEffect(() => {
    if (editingCard) {
      setCardTitle(editingCard.title);
      setCardDescription(editingCard.description);
    }
  }, [editingCard, activeColumnId]);

  return { submitCard, cardTitle,
    setCardTitle, cardDescription, setCardDescription,
  }
}

export default useModalsUpdateCard