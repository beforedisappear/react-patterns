import { Store } from "../../../shared/store";
import { patchApiCard, postApiCard } from "../../../shared/api";

export const useUpsertCard = ({ cards, setCards }: Store) => {
  const createCard = async (
    columnId: string,
    title: string,
    description: string,
  ) => {
    const newCard = {
      id: crypto.randomUUID(),
      columnId,
      title,
      description,
      order: cards.filter((card) => card.columnId === columnId).length,
    };

    await postApiCard(newCard);

    setCards([...cards, newCard]);
  };

  const updateCard = async (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => {
    const updatedCard = await patchApiCard(id, {
      title,
      description,
      columnId,
      order,
    });
    setCards(cards.map((card) => (card.id === id ? updatedCard : card)));
  };

  return {
    createCard,
    updateCard,
  };
};
