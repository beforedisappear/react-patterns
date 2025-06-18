import { useState } from "react";
import { Card, Column } from "../interfaces";
import { cardsApi } from "../modules/cardsApi";
import {
  CreateCardPayload,
  DeleteCardPayload,
  UpdateCardPayload,
} from "../modules/cardsApi/cardsApi";

export const useCards = () => {
  const [cards, setCards] = useState<Card[]>([]);

  const updateCard = async (cardInfo: UpdateCardPayload) => {
    const updatedCard = await cardsApi.updateCard(cardInfo);

    setCards((prevCards) =>
      prevCards.map((card) => (card.id === cardInfo.id ? updatedCard : card)),
    );
  };

  const createCard = async (cardInfo: CreateCardPayload) => {
    const newCard = await cardsApi.createCard(cardInfo);

    setCards((prevCards) => [...prevCards, newCard]);
  };

  const fetchCards = async () => {
    const cards = await cardsApi.getCards();

    setCards(cards);
  };

  const deleteCard = async (id: DeleteCardPayload["id"]) => {
    await cardsApi.deleteCard(id);

    setCards((prevCards) => prevCards.filter((card) => card.id !== id));
  };

  const onDeleteColumn = async (columnId: Column["id"]) => {
    setCards(
      cards.map((card) =>
        card.columnId === columnId ? { ...card, columnId: null } : card,
      ),
    );
  };

  return {
    cards,
    updateCard,
    createCard,
    fetchCards,
    deleteCard,
    onDeleteColumn,
  };
};
