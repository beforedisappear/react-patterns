import { Column } from "../../interfaces";
import { useModalState, useSetColumn } from "./editColumnModalStore";

export const useEditColumnModal = () => {
  const { openModal } = useModalState();
  const setColumn = useSetColumn();

  return {
    editColumn: (column: Column) => {
      setColumn(column);

      openModal();
    },
  };
};
