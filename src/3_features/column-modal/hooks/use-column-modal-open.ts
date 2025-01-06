import { useColumnModalContext } from '../contexts/column-modal-context';

export const useColumnModalOpen = () => {
  const { openEditColumnModal, openCreateColumnModal } = useColumnModalContext();

  return {
    openEditColumnModal,
    openCreateColumnModal,
  };
};
