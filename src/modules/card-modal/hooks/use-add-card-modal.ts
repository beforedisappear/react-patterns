import { useEffect } from "react";
import { useCardFormData } from "../components/use-card-form-data";
import { Card } from "@/interfaces/todolist";

export const useAddCardModal = ({
  createCard,
  closeCardModal,
  selectedCard,
}: {
  createCard: (card: Card) => Promise<void>;
  closeCardModal: () => void;
  selectedCard: Omit<Card, "order"> | null;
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
