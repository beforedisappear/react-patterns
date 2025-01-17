import { useCardsRepository } from "./cards-repository.tsx";
import { useEffect, useState } from "react";
import { Card } from "../../domain";

export const useCards = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const cardRepo = useCardsRepository();

  const getCards = async () => {
    const cards = await cardRepo.getCards();
    setCards(cards);
  };

  const createCard = async ({
    title,
    description,
    columnId,
  }: {
    columnId: string;
    title: string;
    description: string;
  }) => {
    await cardRepo.createCard({ title, description, columnId });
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
    getCards,
    updateCard,
    deleteCard,
    createCard,
  };
};
