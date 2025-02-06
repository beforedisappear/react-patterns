import {
  modalCardContext,
  modalColumnContext,
} from "./components/modal-context";
import { useColumnModal, useCardModal } from "./hooks";

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const columnModal = useColumnModal();

  const cardModal = useCardModal({
    activeColumnId: columnModal.activeColumnId,
    setActiveColumnId: columnModal.setActiveColumnId,
  });

  return (
    <modalColumnContext.Provider value={columnModal}>
      <modalCardContext.Provider value={cardModal}>
        {children}
      </modalCardContext.Provider>
    </modalColumnContext.Provider>
  );
}
