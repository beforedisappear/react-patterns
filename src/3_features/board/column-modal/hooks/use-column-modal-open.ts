import { columnModalStore } from '../model/column-modal.store';

export const useColumnModalOpen = () => {
  const { openModal: openCreateColumnModal } = columnModalStore.use.addModal();
  const { openModal: openEditColumnModal } = columnModalStore.use.editModal();

  return {
    openEditColumnModal,
    openCreateColumnModal,
  };
};
