import { useModalContext } from "../components/modal-context";

export function useModalOpen() {
  const context = useModalContext();

  return {
    openCardModal: context.openCardModal,
    openColumnModal: context.openColumnModal,
  };
}
