import { TColumn } from '@/entities/board';

import { Modal } from '@/shared/ui/modal';

import { useEditCardForm } from '../hooks/use-edit-card-form';
import { useCardModalContext } from '../model/context';
import { CardForm } from './card-form';

type Props = {
  columns: TColumn[];
  updateCard?: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number
  ) => void;
};

export const EditCardModal = (props: Props) => {
  const { columns, updateCard } = props;

  const { isEditCardModalOpen, setIsEditCardModalModalOpen, editingCard } =
    useCardModalContext();

  const {
    dropForm,
    formData,
    onChangeColumnId,
    onChangeDescription,
    onChangeTitle,
    onEditCardSubmit,
  } = useEditCardForm({
    editingCard,
    updateCard,
  });

  const handleOpenChange = (open: boolean) => {
    setIsEditCardModalModalOpen(open);
    if (!open) dropForm();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onEditCardSubmit({ ...formData });
    handleOpenChange(false);
  };

  return (
    <Modal
      title={'Редактирование'}
      onOpenChange={handleOpenChange}
      open={isEditCardModalOpen}
    >
      <CardForm
        formData={formData}
        onChangeColumn={onChangeColumnId}
        onChangeTitle={onChangeTitle}
        onChangeDescription={onChangeDescription}
        onSubmit={handleSubmit}
        onCancelClick={() => setIsEditCardModalModalOpen(false)}
        submitText="Обновить"
        columns={columns}
        editingCard={editingCard}
      />
    </Modal>
  );
};
