import { useCardModalContext } from '../model/context';

export const useCardModalOpen = () => {
  const { openCreateCardModal, openEditCardModal } = useCardModalContext();

  return {
    openCreateCardModal,
    openEditCardModal,
  };
};
