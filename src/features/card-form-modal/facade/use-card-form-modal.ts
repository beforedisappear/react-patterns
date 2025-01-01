import { Card } from "../domain";
import { useCardFormModalStore } from "../view-model/use-card-form-modal-store";

export const useCardFormModal = () => {
  const setIsCardModalOpen = useCardFormModalStore(
    ({ setIsCardModalOpen }) => setIsCardModalOpen,
  );
  const setEditingCard = useCardFormModalStore(
    ({ setEditingCard }) => setEditingCard,
  );
  const setActiveColumnId = useCardFormModalStore(
    ({ setActiveColumnId }) => setActiveColumnId,
  );

  const handleEditCardModalOpen = (card: Card) => () => {
    setEditingCard(card);
    setIsCardModalOpen(true);
  };

  const handleAddCardModalOpen = (columnId: string) => () => {
    setActiveColumnId(columnId);
    setIsCardModalOpen(true);
  };

  return {
    handleEditCardModalOpen,
    handleAddCardModalOpen,
  };
};
