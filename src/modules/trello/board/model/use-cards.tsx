import { useCardsRepository } from "../../../../services/board/model/card/cards-repository.tsx";
import { useEffect, useState } from "react";
import { Card } from "../../../../services/board/domain";

export const useCards = () => {
  const cardRepo = useCardsRepository();
  const [cards, setCards] = useState<Card[]>([]);

  const getCards = async () => {
    const cards = await cardRepo.getCards();
    setCards(cards);
  };

  const createCard = async ({ card }: { card: Omit<Card, "id" | "order"> }) => {
    await cardRepo.createCard({ ...card, columnId: card.columnId });
    await getCards();
  };

  const updateCard = async ({
    id,
    description,
    title,
    order,
  }: {
    id: string;
    title: string;
    description: string;
    columnId: string | null;
    order?: number;
  }) => {
    await cardRepo.updateCard({
      id,
      title,
      description,
      order: order || cards.length,
    });
    await getCards();
  };

  const moveCard = async ({
    id,
    description,
    title,
    order = cards.length,
    columnId,
  }: {
    id: string;
    title: string;
    description: string;
    columnId: string | null;
    order?: number;
  }) => {
    await cardRepo.updateCard({
      id,
      title,
      description,
      order: order,
    });
    setCards((prevCards) => {
      const updatedCards = prevCards.map((card) => {
        if (card.id === id) {
          return { ...card, columnId: columnId, order: order };
        }
        if (
          card.columnId === columnId &&
          card.order >= order &&
          card.id !== id
        ) {
          return { ...card, order: card.order + 1 };
        }
        return card;
      });
      return updatedCards;
    });
  };

  const deleteCard = async (id: string) => {
    await cardRepo.deleteCard(id);
    await getCards();
  };

  useEffect(() => {
    getCards().then();
  }, []);

  return {
    cards,
    updateCard,
    deleteCard,
    createCard,
    moveCard,
  };
};
