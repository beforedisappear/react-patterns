import { useAddCardModal } from './use-add-card-modal';
import { useEditCardModal } from './use-edit-card-modal';

export const useCardModal = () => {
  const addCardModal = useAddCardModal();
  const editCardModal = useEditCardModal();

  return {
    ...addCardModal,
    ...editCardModal,
  };
};
