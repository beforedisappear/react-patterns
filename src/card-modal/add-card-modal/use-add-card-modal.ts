import { useEffect } from "react";
import { Card } from "../../hooks/types";
import { useCardFormData } from "../shared/use-card-form-data";

export const useAddCardModal = ({
  createCard,
  closeCardModal,
  selectedCard,
}: {
  createCard: (card: Card) => Promise<void>;
  closeCardModal: () => void;
  selectedCard: Card | null;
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

  return {
    cardFormData,
    handleChangeCardColumn,
    handleChangeCardDescription,
    handleChangeCardTitle,
    handleCreateCard,
  };
};
