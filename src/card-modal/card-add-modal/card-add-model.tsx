import { CardModalView } from '../components/card-modal-view';
import { CardModelProps } from '../models/type';
import { useCardModalContext } from '../providers/use-card-modal-context';
import { CardAddForm } from './card-add-form';
import { useCardAddForm } from './use-card-add-form';

export const CardAddModal = ({ createCard }: Omit<CardModelProps, 'updateCard' | 'columns'>) => {
  const {
    isOpenModalAdd,
    closeCardModal,
    cardTitle,
    setCardTitle: onChangeTitle,
    cardDescription,
    setCardDescription: onChangeDescription,
  } = useCardModalContext();
  const { onSubmit } = useCardAddForm({ createCard });

  if (!isOpenModalAdd) {
    return null;
  }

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
