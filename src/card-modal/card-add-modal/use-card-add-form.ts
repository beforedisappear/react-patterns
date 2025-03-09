import { CardModelProps } from '../models/type';
import { useCardModalContext } from '../providers/use-card-modal-context';

export const useCardAddForm = ({ createCard }: Omit<CardModelProps, 'columns' | 'updateCard'>) => {
  const { closeCardModal, cardTitle, cardDescription, activeColumnId } = useCardModalContext();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!activeColumnId) {
      return;
    }
    await createCard(activeColumnId, cardTitle, cardDescription);

    closeCardModal();
  };

  return { onSubmit };
};
