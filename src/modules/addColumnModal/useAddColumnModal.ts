import { useModalState, useSetOrder } from "./addColumnModalStore";
import type { Column } from "../../interfaces";
export const useAddColumnModal = () => {
  const setOrder = useSetOrder();
  const { openModal } = useModalState();

  return {
    addColumn: (order: Column["order"]) => {
      setOrder(order);

      openModal();
    },
  };
};
