import { useEffect, useState } from "react";
import { Card, cardApi } from "../../entities/card";

export const useLoadCard = () => {
  const [cards, setCards] = useState<Card[]>([]);

  useEffect(() => {
    cardApi
      .getCards()
      .then((response) => setCards(response.data))
      .catch(console.error);
  }, []);

  const refetchCards = async () => {
    cardApi
      .getCards()
      .then((response) => setCards(response.data))
      .catch(console.error);
  };

  return {
    cards,
    refetchCards,
  };
};
