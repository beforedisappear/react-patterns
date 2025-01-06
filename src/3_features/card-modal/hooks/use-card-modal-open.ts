import { useCardModalContext } from '../contexts/card-modal-context';

export const useCardModalOpen = () => {
  const { openCreateCardModal, openEditCardModal } = useCardModalContext();

  return {
    openCreateCardModal,
    openEditCardModal,
  };
};
