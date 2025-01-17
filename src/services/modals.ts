import { useCardModal } from "../card-modal/common/use-card-modal";
import { useColumnModal } from "../column-modal/common/use-column-modal";
import { ModalsService } from "../hooks/modals-context";

export const useModals = (): ModalsService => {
  const cardModals = useCardModal();
  const columnModals = useColumnModal();

  return {
    activeColumnId: cardModals.activeColumnId,
    isCreateCardModalOpen: cardModals.isCreateModalOpen,
    openCreateCardModal: cardModals.openCreateModal,
    closeCreateCardModal: cardModals.closeCreateModal,

    editingCard: cardModals.editingCard,
    isEditCardModalOpen: cardModals.isEditModalOpen,
    openEditCardModal: cardModals.openEditModal,
    closeEditCardModal: cardModals.closeEditModal,

    isCreateColumnModalOpen: columnModals.isCreateModalOpen,
    openCreateColumnModal: columnModals.openCreateModal,
    closeCreateColumnModal: columnModals.closeCreateModal,

    editingColumn: columnModals.editingColumn,
    isEditColumnModalOpen: columnModals.isEditModalOpen,
    openEditColumnModal: columnModals.openEditModal,
    closeEditColumnModal: columnModals.closeEditModal,
  };
};
