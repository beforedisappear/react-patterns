import { CardModelProps } from '../models/type';
import { useCardModalContext } from '../providers/use-card-modal-context';

export const useCardForm = ({ createCard, updateCard }: Omit<CardModelProps, 'columns'>) => {
  const {
    closeCardModal,
    editingCard,
    cardTitle,
    cardDescription,
    cardColumnId,
    activeColumnId,
  } = useCardModalContext();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const columnId = editingCard ? cardColumnId : activeColumnId;
    if (editingCard) {
      await updateCard(
        editingCard.id,
        cardTitle,
        cardDescription,
        columnId === '' ? null : columnId,
        editingCard.order,
      );
    } else {
      if (!columnId) {
        return;
      }
      await createCard(columnId, cardTitle, cardDescription);
    }

    closeCardModal();
  };

  return { onSubmit };
};
