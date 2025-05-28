import { useColumnModalContext } from "./column-modal-context";

export const useColumnModalOpen = () => {
  const {
    clickAddColumn,
    clickEditColumn,
    selectedColumn,
    isEditingColumn,
    closeColumnModal,
    idOpenedColumnModal,
  } = useColumnModalContext();

  return {
    clickAddColumn,
    clickEditColumn,
    selectedColumn,
    isEditingColumn,
    closeColumnModal,
    idOpenedColumnModal,
  };
};
