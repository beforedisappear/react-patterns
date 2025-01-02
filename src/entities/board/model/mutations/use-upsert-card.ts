import { patchApiCard, postApiCard } from "@/kernel/api";
import { useBoardStore } from "../board-store";

export const useUpsertCard = () => {
  const addStoreCard = useBoardStore(({ addCard }) => addCard);
  const updateStoreCard = useBoardStore(({ updateCard }) => updateCard);
  const getCardsCountByColumnId = useBoardStore(
    ({ getCardsCountByColumnId }) => getCardsCountByColumnId,
  );

  const createCard = async ({
    columnId,
    description,
    title,
    userId,
  }: {
    columnId: string;
    title: string;
    description: string;
    userId: string | null;
  }) => {
    const newCard = {
      id: crypto.randomUUID(),
      columnId,
      title,
      description,
      order: getCardsCountByColumnId(columnId),
      userId,
    };

    await postApiCard(newCard);

    addStoreCard(newCard);
  };

  const updateCard = async ({
    id,
    description,
    title,
    columnId,
    order,
    userId,
  }: {
    id: string;
    title: string;
    description: string;
    columnId: string | null;
    order: number;
    userId: string | null;
  }) => {
    const updatedCard = await patchApiCard({
      id,
      title,
      description,
      columnId,
      order,
      userId,
    });

    updateStoreCard(updatedCard);
  };

  return {
    createCard,
    updateCard,
  };
};
