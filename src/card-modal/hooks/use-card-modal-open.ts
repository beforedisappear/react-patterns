import { useCardModalContext } from '../providers/use-card-modal-context';

export const useCardModalOpen = () => {
  const { openCardModal } = useCardModalContext();
  return { openCardModal };
};
