import { TColumn } from '@/entities/board';

import { Modal } from '@/shared/ui/modal';

import { useCardForm } from '../hooks/use-card-form';
import { useCardModalContext } from '../model/context';
import { CardForm } from './card-form';

type Props = {
  columns: TColumn[];
  createCard?: (
    columnId: string,
    cardTitle: string,
    cardDescription: string
  ) => void;
  updateCard?: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number
  ) => void;
};

export const CardModal = (props: Props) => {
  const { columns, createCard, updateCard } = props;

  const {
    activeColumnId,
    editingCard,
    isCardModalOpen,
    setIsCardModalModalOpen,
  } = useCardModalContext();

  const {
    dropForm,
    formData,
    handleSubmit,
    onChangeColumnId,
    onChangeDescription,
    onChangeTitle,
  } = useCardForm({
    createCard,
    updateCard,
    editingCard,
    activeColumnId,
  });

  const handleFormSubmit = () => {
    setIsCardModalModalOpen(false);
    handleSubmit(formData);
  };

  const handleOpenChange = (open: boolean) => {
    setIsCardModalModalOpen(false);
    if (!open) dropForm();
  };

  return (
    <Modal
      title={
        <h2 className="text-xl font-semibold">
          {editingCard ? 'Редактировать карточку' : 'Добавить карточку'}
        </h2>
      }
      onOpenChange={handleOpenChange}
      open={isCardModalOpen}
    >
      <CardForm
        columns={columns}
        onSubmit={handleFormSubmit}
        formData={formData}
        onCancelClick={() => handleOpenChange(false)}
        onChangeColumn={onChangeColumnId}
        onChangeDescription={onChangeDescription}
        onChangeTitle={onChangeTitle}
      />
    </Modal>
  );
};
