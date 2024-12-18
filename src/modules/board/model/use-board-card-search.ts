import { ChangeEvent, useState } from "react";
import { Store } from "../../../shared/store";

export const useBoardCardSearch = ({ cards }: Store) => {
  const [cardSearchQuery, setCardSearchQuery] = useState("");

  const filteredCards = cards.filter(
    (card) =>
      card.title.toLowerCase().includes(cardSearchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(cardSearchQuery.toLowerCase()),
  );

  return {
    boardCardSearchInputProps: {
      value: cardSearchQuery,
      onChange: (e: ChangeEvent<HTMLInputElement>) =>
        setCardSearchQuery(e.target.value),
    },
    boardCards: filteredCards,
  };
};
