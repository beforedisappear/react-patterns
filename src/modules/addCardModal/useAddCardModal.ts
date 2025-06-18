import { useModalState, useSetColumnId } from "./addCardModalStore";

export const useAddCardModal = () => {
  const { openModal } = useModalState();
  const setColumnId = useSetColumnId();

  return {
    addCard: (columnId: string) => {
      setColumnId(columnId);

      openModal();
    },
  };
};
