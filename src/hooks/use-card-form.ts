import { ChangeEventHandler, useEffect, useState } from "react";
import { Card } from "./types";

export function useCardForm({
  createCard,
  updateCard,
  selectedCard,
  closeCardModal,
}: {
  selectedCard: Card | null;
  closeCardModal: () => void;
  createCard: (card: Card) => Promise<void>;
  updateCard: (card: Card) => Promise<void>;
}) {
  const [cardFormData, setCardFormData] = useState<Card | null>(selectedCard);
  const handleChangeCardTitle: ChangeEventHandler<HTMLInputElement> = (e) => {
    setCardFormData((prev) => ({ ...prev!, title: e.target.value }));
  };

  useEffect(() => {
    setCardFormData(selectedCard);
  }, [selectedCard]);

  const handleChangeCardDescription: ChangeEventHandler<HTMLTextAreaElement> = (
    e,
  ) => {
    setCardFormData((prev) => ({ ...prev!, description: e.target.value }));
  };

  const handleChangeCardColumn: ChangeEventHandler<HTMLSelectElement> = (e) => {
    setCardFormData((prev) => ({ ...prev!, columnId: e.target.value }));
  };

  const handleCreateCard = async () => {
    if (!cardFormData) {
      return;
    }

    try {
      await createCard(cardFormData);

      closeCardModal();
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdateCard = async () => {
    if (!cardFormData) {
      return;
    }

    updateCard(cardFormData);
    closeCardModal();
  };

  const clearCardFormData = () => {
    setCardFormData(null);
  };

  return {
    handleChangeCardTitle,
    handleChangeCardDescription,
    handleChangeCardColumn,
    handleCreateCard,
    handleUpdateCard,
    cardFormData,
    clearCardFormData,
  };
}
