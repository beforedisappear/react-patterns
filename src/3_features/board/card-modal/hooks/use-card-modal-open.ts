import { cardModalStore } from '../model/card-modal.store';

export const useCardModalOpen = () => {
  const { openModal: openAddCardModal } = cardModalStore.use.addModal();
  const { openModal: openEditCardModal } = cardModalStore.use.editModal();

  return {
    openAddCardModal,
    openEditCardModal,
  };
};
