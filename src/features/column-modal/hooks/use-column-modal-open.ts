import { useColumnModalContext } from '../model/context';

export const useColumnModalOpen = () => {
  const { openEditColumnModal, openCreateColumnModal } = useColumnModalContext();

  return {
    openEditColumnModal,
    openCreateColumnModal,
  };
};
