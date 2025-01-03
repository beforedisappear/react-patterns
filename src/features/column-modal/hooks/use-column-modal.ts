import { useAddColumnModal } from './use-add-column-modal';
import { useEditColumnModal } from './use-edit-column-modal';

export const useColumnModal = () => {
  const editColumnModal = useEditColumnModal();
  const addColumnModal = useAddColumnModal();

  return {
    ...editColumnModal,
    ...addColumnModal,
  };
};
