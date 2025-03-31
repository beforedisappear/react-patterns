import { globalModalEvents } from '@/interfaces/global-modal-events';
import { CardModalView } from '../components/card-modal-view';
import { useCardModal } from '../hooks/use-card-modal';
import { CardAddForm } from './card-add-form';
import { useCards } from '@/services/card';

export const CardAddModal = () => {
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
  const cards = useCards({ shouldFetch: false });

  if (!isOpenModalAdd) {
    return null;
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!activeColumnId) {
      return;
    }
    await cards.createCard(activeColumnId, cardTitle, cardDescription);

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
