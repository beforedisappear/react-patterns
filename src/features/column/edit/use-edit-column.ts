import { columnsApi } from "../../../services/column";
import { Column } from "../../../services/column";

export const useEditColumn = () => {
  return async (column: Column, onSuccess?: () => void) => {
    try {
      await columnsApi.editColumn(column);
      onSuccess?.();
    } catch (e) {
      console.error(e);
    }
  };
};
