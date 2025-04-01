import { CardEditForm } from './card-edit-form';
import { CardModalView } from '../components/card-modal-view';
import { useCardModal } from '../hooks/use-card-modal';
import { globalModalEvents } from '@/kernel/global-modal-events';
import { useCards } from '@/services/useCards';
import { useColumns } from '@/services/useColumns';

export const CardEditModal = () => {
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
  const { columns } = useColumns({ shouldFetch: false });
  const cards = useCards({ shouldFetch: false });

  if (!isOpenModalEdit) {
    return null;
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editingCard) {
      await cards.updateCard(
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
