import { ChangeEvent, useState } from "react";
import { CardFormData } from "../domain.ts";

export const useCardForm = (initialData: CardFormData) => {
  const [cardTitle, setCardTitle] = useState(initialData.cardTitle);
  const [cardDescription, setCardDescription] = useState(
    initialData.cardDescription,
  );
  const [cardColumnId, setCardColumnId] = useState<string>(
    initialData.cardColumnId,
  );

  return {
    data: {
      cardTitle,
      cardDescription,
      cardColumnId,
    },
    reset: () => {
      setCardTitle("");
      setCardDescription("");
      setCardColumnId("");
    },
    titleInputProps: {
      value: cardTitle,
      onChange: (e: ChangeEvent<HTMLInputElement>) =>
        setCardTitle(e.target.value),
    },
    descriptionTextareaProps: {
      value: cardDescription,
      onChange: (e: ChangeEvent<HTMLTextAreaElement>) =>
        setCardDescription(e.target.value),
    },
    columnIdSelectProps: {
      value: cardColumnId,
      onChange: (e: ChangeEvent<HTMLSelectElement>) =>
        setCardColumnId(e.target.value),
    },
  };
};
