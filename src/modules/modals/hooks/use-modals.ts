import { useCardModal } from "../model/use-card-modal";
import { useColumnModal } from "../model/use-column-modal";

export function useModals() {
  const {
    isOpen: cardIsOpen,
    cardColumnId,
    cardDescription,
    cardTitle,
    editingCard,
    setCardColumnId,
    setCardDescription,
    setCardTitle,
    setEditingCard,
    setIsOpen: setIsCardModalOpen,
  } = useCardModal();

  const {
    columnTitle,
    editingColumn,
    isOpen: columnIsOpen,
    setColumnTitle,
    setEditingColumn,
    setIsOpen: setIsColumnModalOpen,
  } = useColumnModal();

  return {
    cardIsOpen,
    cardColumnId,
    cardDescription,
    cardTitle,
    editingCard,
    setCardColumnId,
    setCardDescription,
    setCardTitle,
    setEditingCard,
    setIsCardModalOpen,
    columnTitle,
    editingColumn,
    columnIsOpen,
    setColumnTitle,
    setEditingColumn,
    setIsColumnModalOpen,
  };
}
