import { patchApiCard, postApiCard } from "@/kernel/api.ts";
import { useBoardStore } from "../store";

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
  }: {
    columnId: string;
    title: string;
    description: string;
  }) => {
    const newCard = {
      id: crypto.randomUUID(),
      columnId,
      title,
      description,
      order: getCardsCountByColumnId(columnId),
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
  }: {
    id: string;
    title: string;
    description: string;
    columnId: string | null;
    order: number;
  }) => {
    const updatedCard = await patchApiCard(id, {
      title,
      description,
      columnId,
      order,
    });

    updateStoreCard(updatedCard);
  };

  return {
    createCard,
    updateCard,
  };
};
