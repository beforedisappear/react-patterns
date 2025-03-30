import { CardEditForm } from './card-edit-form';
import { CardModalView } from '../components/card-modal-view';
import { CardModelProps } from '../models/type';
import { useCardModal } from '../hooks/use-card-modal';
import { globalModalEvents } from '@/interfaces/global-modal-events';

export const CardEditModal = ({ updateCard, columns }: Omit<CardModelProps, 'createCard'>) => {
  const {
    openEditCardModal,
    isOpenModalEdit,
    closeCardModal,
    cardTitle,
    setCardTitle: onChangeTitle,
    cardDescription,
    setCardDescription: onChangeDescription,
    cardColumnId,
    setCardColumnId: onChangeColumnId,
    editingCard,
  } = useCardModal();
  globalModalEvents.useEvent('openEditCardModal', openEditCardModal);

  if (!isOpenModalEdit) {
    return null;
  }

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

  return (
    <CardModalView title="Edit Card" onClose={closeCardModal}>
      <CardEditForm
        columnId={cardColumnId}
        columns={columns}
        description={cardDescription}
        title={cardTitle}
        onClose={closeCardModal}
        onChangeColumnId={onChangeColumnId}
        onChangeDescription={onChangeDescription}
        onChangeTitle={onChangeTitle}
        onSubmit={onSubmit}
      />
    </CardModalView>
  );
};
