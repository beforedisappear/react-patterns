import { columnModalStore } from '../model/column-modal.store';

export const useAddColumnModal = () => {
  const [open, openChange] = columnModalStore((state) => [
    state.addColumnModalOpen,
    state.onAddColumnModalOpenChange,
  ]);

  return { open, openChange };
};
