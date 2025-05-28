import { useEffect } from "react";
import { Card } from "../../hooks/types";
import { useCardFormData } from "../shared/use-card-form-data";

export const useUpdateCardModal = ({
  closeCardModal,
  selectedCard,
  updateCard,
}: {
  closeCardModal: () => void;
  selectedCard: Card | null;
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
