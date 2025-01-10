import { useColumnModalContext } from "./common/column-modal-context";

export function useColumnModalOpen() {
  const context = useColumnModalContext();

  return {
    openColumnModal: context.openColumnModal,
    editColumn: context.editColumn,
  };
}
