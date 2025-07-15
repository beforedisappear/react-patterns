import { useEffect } from "react";
import { useCardFormData } from "../components/use-card-form-data";
import { Card } from "@/interfaces/todolist";

export const useUpdateCardModal = ({
  closeCardModal,
  selectedCard,
  updateCard,
}: {
  closeCardModal: () => void;
  selectedCard: Omit<Card, "order"> | null;
  updateCard: (card: Card) => Promise<void>;
}) => {
  const {
    cardFormData,
    handleChangeCardColumn,
    handleChangeCardDescription,
    handleChangeCardTitle,
    setInitialValues,
  } = useCardFormData();

  useEffect(() => {
    setInitialValues(selectedCard);
  }, [setInitialValues, selectedCard]);

  const handleUpdateCard = async () => {
    if (!cardFormData) {
      return;
    }

    updateCard(cardFormData);
    closeCardModal();
  };

  return {
    cardFormData,
    handleChangeCardColumn,
    handleChangeCardDescription,
    handleChangeCardTitle,
    handleUpdateCard,
  };
};
