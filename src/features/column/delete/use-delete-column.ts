import { columnsApi } from "../../../services/column";

export const useDeleteColumn = () => {
  return async (id: string, onSuccess?: () => void) => {
    try {
      await columnsApi.deleteColumn(id);
      onSuccess?.();
    } catch (e) {
      console.error(e);
    }
  };
};
