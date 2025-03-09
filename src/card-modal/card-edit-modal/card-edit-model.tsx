import { CardEditForm } from './card-edit-form';
import { CardModalView } from '../components/card-modal-view';
import { useCardEditForm } from './use-card-edit-form';
import { CardModelProps } from '../models/type';
import { useCardModalContext } from '../providers/use-card-modal-context';

export const CardEditModal = ({ updateCard, columns }: Omit<CardModelProps, 'createCard'>) => {
  const {
    isOpenModalEdit,
    closeCardModal,
    cardTitle,
    setCardTitle: onChangeTitle,
    cardDescription,
    setCardDescription: onChangeDescription,
    cardColumnId,
    setCardColumnId: onChangeColumnId,
  } = useCardModalContext();
  const { onSubmit } = useCardEditForm({ updateCard });

  if (!isOpenModalEdit) {
    return null;
  }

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
