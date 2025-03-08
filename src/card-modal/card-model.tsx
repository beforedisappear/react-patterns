import { CardEditForm } from './components/card-edit-form';
import { CardModalView } from './components/card-modal-view';
import { useCardForm } from './hooks/use-card-form';
import { CardModelProps } from './models/type';
import { useCardModalContext } from './providers/use-card-modal-context';

export const CardModal = ({ updateCard, createCard, columns }: CardModelProps) => {
  const {
    isCardModalOpen,
    closeCardModal,
    isEdit,
    cardTitle,
    setCardTitle: onChangeTitle,
    cardDescription,
    setCardDescription: onChangeDescription,
    cardColumnId,
    setCardColumnId: onChangeColumnId,
  } = useCardModalContext();
  const { onSubmit } = useCardForm({ createCard, updateCard });

  if (!isCardModalOpen) {
    return null;
  }

  return (
    <CardModalView isEdit={isEdit} onClose={closeCardModal}>
      <CardEditForm
        columnId={cardColumnId}
        columns={columns}
        isEdit={isEdit}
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
