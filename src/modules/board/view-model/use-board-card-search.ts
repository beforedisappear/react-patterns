import { ChangeEvent, useState } from "react";
import { Store } from "../../../shared/store";
import { getCardFilterBySearchQuery } from "../../../entities/board";

export const useBoardCardSearch = ({ cards }: Store) => {
  const [cardSearchQuery, setCardSearchQuery] = useState("");

  const filteredCards = cards.filter(
    getCardFilterBySearchQuery(cardSearchQuery),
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
