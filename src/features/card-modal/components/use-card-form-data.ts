import { Card } from "@/interfaces/todolist";
import { ChangeEventHandler, useCallback, useState } from "react";

export const useCardFormData = () => {
  const [cardFormData, setCardFormData] = useState<Card | null>();

  const handleChangeCardTitle: ChangeEventHandler<HTMLInputElement> = (e) => {
    setCardFormData((prev) => ({ ...prev!, title: e.target.value }));
  };

  const handleChangeCardDescription: ChangeEventHandler<HTMLTextAreaElement> = (
    e,
  ) => {
    setCardFormData((prev) => ({ ...prev!, description: e.target.value }));
  };

  const handleChangeCardColumn: ChangeEventHandler<HTMLSelectElement> = (e) => {
    setCardFormData((prev) => ({ ...prev!, columnId: e.target.value }));
  };

  const setInitialValues = useCallback((card: Card | null) => {
    setCardFormData(card);
  }, []);

  return {
    cardFormData,
    handleChangeCardTitle,
    handleChangeCardDescription,
    handleChangeCardColumn,
    setInitialValues,
  };
};
