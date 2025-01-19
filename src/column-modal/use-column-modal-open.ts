import { useModalsContext } from "../hooks/modals-context";

export function useColumnModalOpen() {
  const context = useModalsContext();

  return {
    openColumnModal: context.openCreateColumnModal,
    editColumn: context.openEditColumnModal,
  };
}
