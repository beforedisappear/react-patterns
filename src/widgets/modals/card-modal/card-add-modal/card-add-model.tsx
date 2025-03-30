import { globalModalEvents } from '@/interfaces/global-modal-events';
import { CardModalView } from '../components/card-modal-view';
import { useCardModal } from '../hooks/use-card-modal';
import { CardModelProps } from '../models/type';
import { CardAddForm } from './card-add-form';

export const CardAddModal = ({ createCard }: Omit<CardModelProps, 'updateCard' | 'columns'>) => {
  const {
    openAddCardModal,
    isOpenModalAdd,
    closeCardModal,
    cardTitle,
    setCardTitle: onChangeTitle,
    cardDescription,
    setCardDescription: onChangeDescription,
    activeColumnId,
  } = useCardModal();
  globalModalEvents.useEvent('openAddCardModal', openAddCardModal);

  if (!isOpenModalAdd) {
    return null;
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!activeColumnId) {
      return;
    }
    await createCard(activeColumnId, cardTitle, cardDescription);

    closeCardModal();
  };

  return (
    <CardModalView title="Add Card" onClose={closeCardModal}>
      <CardAddForm
        description={cardDescription}
        title={cardTitle}
        onClose={closeCardModal}
        onChangeDescription={onChangeDescription}
        onChangeTitle={onChangeTitle}
        onSubmit={onSubmit}
      />
    </CardModalView>
  );
};
