import {
  modalCardContext,
  modalColumnContext,
  modalUserContext,
} from "./components/modal-context";
import { useColumnModal } from "./hooks/use-column-modal";
import { useCardModal } from "./hooks/use-card-modal";
import { useUserModal } from "./hooks/use-user-modal";

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const columnModal = useColumnModal();

  const cardModal = useCardModal({
    activeColumnId: columnModal.activeColumnId,
    setActiveColumnId: columnModal.setActiveColumnId,
  });

  const userModal = useUserModal();

  return (
    <modalColumnContext.Provider value={columnModal}>
      <modalCardContext.Provider value={cardModal}>
        <modalUserContext.Provider value={userModal}>
          {children}
        </modalUserContext.Provider>
      </modalCardContext.Provider>
    </modalColumnContext.Provider>
  );
}

export function ModalUserProvider({ children }: { children: React.ReactNode }) {
  const userModal = useUserModal();

  return (
    <modalUserContext.Provider value={userModal}>
      {children}
    </modalUserContext.Provider>
  );
}