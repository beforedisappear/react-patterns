import { patchApiColumn, postApiColumn } from "@/kernel/api";
import { useBoardStore } from "../board-store";

export const useUpsertColumn = () => {
  const getColumnsCount = useBoardStore(
    ({ getColumnsCount }) => getColumnsCount,
  );
  const addStoreColumn = useBoardStore(({ addColumn }) => addColumn);
  const updateStoreColumn = useBoardStore(({ updateColumn }) => updateColumn);

  const createColumn = async ({ title }: { title: string }) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order: getColumnsCount(),
    };

    await postApiColumn(newColumn);

    addStoreColumn(newColumn);
  };

  const updateColumn = async ({
    id,
    title,
    order,
  }: {
    id: string;
    title: string;
    order: number;
  }) => {
    const updatedColumn = await patchApiColumn({
      id,
      title,
      order,
    });

    updateStoreColumn(updatedColumn);
  };

  return {
    createColumn,
    updateColumn,
  };
};
