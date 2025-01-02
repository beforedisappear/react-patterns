import { TCard } from '@/entities/board';

import { useCardModalContext } from '../model/context';

export const useCardModalOpen = () => {
  const { setActiveColumnId, setIsCardModalModalOpen, setEditingCard } = useCardModalContext();

  return {
    addCard: (colId: string) => {
      setActiveColumnId(colId);
      setEditingCard(null);
      setIsCardModalModalOpen(true);
    },
    editCard: (c: TCard) => {
      setEditingCard(c);
      setIsCardModalModalOpen(true);
    },
  };
};
