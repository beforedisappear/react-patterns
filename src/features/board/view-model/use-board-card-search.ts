import { ChangeEvent, useState } from "react";
import { getCardFilterBySearchQuery } from "@/entities/board";
import { Card } from "../domain.ts";

export const useBoardCardSearch = ({ cards }: { cards: Card[] }) => {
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
