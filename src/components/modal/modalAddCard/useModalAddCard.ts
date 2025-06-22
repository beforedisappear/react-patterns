import { useEffect, useState } from "react";

const useModalsAddCard = (
  {
    createCard,
    onModalClose,
    activeColumnId,
  }:
  {
    createCard: (
      columnId: string, title: string, description: string,
    ) => Promise<void>;
    onModalClose: () => void;
    activeColumnId: string | null;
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

    if (!activeColumnId) {
      return;
    }

    createCard(activeColumnId, cardTitle, cardDescription);

    resetModal();
    onModalClose()
  };

  useEffect(() => {
    resetModal();
  }, [activeColumnId]);

  return { submitCard, cardTitle,
    setCardTitle, cardDescription, setCardDescription,
  }
}

export default useModalsAddCard