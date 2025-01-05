import { columnsApi } from "../../../entities/columns";
import { Column } from "../../../entities/columns";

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
