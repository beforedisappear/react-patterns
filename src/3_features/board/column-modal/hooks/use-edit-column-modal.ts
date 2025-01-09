import { columnModalStore } from '../model/column-modal.store';

export const useEditColumnModal = () => {
  const [open, editingColumn, openChange] = columnModalStore((state) => [
    state.editColumnModalOpen,
    state.editingColumn,
    state.onEditColumnModalOpenChange,
  ]);

  return {
    open,
    editingColumn,
    openChange,
  };
};
