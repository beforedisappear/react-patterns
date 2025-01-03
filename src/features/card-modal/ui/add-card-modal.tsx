import { Modal } from '@/shared/ui/modal';

import { useAddCardForm } from '../hooks/use-add-card-form';
import { useCardModalContext } from '../model/context';
import { CardForm } from './card-form';

type Props = {
  createCard?: (columnId: string, cardTitle: string, cardDescription: string) => void;
};

export const AddCardModal = (props: Props) => {
  const { createCard } = props;

  const { setIsAddCardModalModalOpen, isAddCardModalOpen, activeColumnId } =
    useCardModalContext();

  const {
    dropForm,
    formData,
    onAddCardSubmit,
    onChangeColumnId,
    onChangeDescription,
    onChangeTitle,
  } = useAddCardForm({ activeColumnId, createCard });

  const handleOpenChange = (open: boolean) => {
    setIsAddCardModalModalOpen(open);
    if (!open) dropForm();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onAddCardSubmit({ ...formData });
    handleOpenChange(false);
  };

  return (
    <Modal title="Создание" onOpenChange={handleOpenChange} open={isAddCardModalOpen}>
      <CardForm
        formData={formData}
        onChangeColumn={onChangeColumnId}
        onChangeTitle={onChangeTitle}
        onChangeDescription={onChangeDescription}
        onSubmit={handleSubmit}
        onCancelClick={() => setIsAddCardModalModalOpen(false)}
        submitText="Создать"
      />
    </Modal>
  );
};
