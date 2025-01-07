import { columnsApi } from "../../../services/column";

export const useCreateColumn = () => {
  return async (title: string, order: number, onSuccess?: () => void) => {
    const newColumn = {
      id: crypto.randomUUID(),
      title,
      order,
    };

    try {
      await columnsApi.createColumn(newColumn);
      onSuccess?.();
    } catch (e) {
      console.error(e);
    }
  };
};
