import { CardModelProps } from '../models/type';
import { useCardModalContext } from '../providers/use-card-modal-context';

export const useCardEditForm = ({ updateCard }: Omit<CardModelProps, 'createCard' | 'columns'>) => {
  const { closeCardModal, editingCard, cardTitle, cardDescription, cardColumnId } =
    useCardModalContext();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editingCard) {
      await updateCard(
        editingCard.id,
        cardTitle,
        cardDescription,
        cardColumnId === '' ? null : cardColumnId,
        editingCard.order,
      );
    }
    closeCardModal();
  };

  return { onSubmit };
};
