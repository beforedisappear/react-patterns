import { useCards } from '@/services/board';

import { Modal } from '@/shared/ui/modal';

import { useCardModalContext } from './contexts/card-modal-context';
import { useAddCardForm } from './hooks/use-add-card-form';
import { CardForm } from './ui/card-form';

export const AddCardModal = () => {
  const { createCard } = useCards({ shouldFetch: false });

  const { setIsAddCardModalModalOpen, isAddCardModalOpen, activeColumnId } = useCardModalContext();

  const {
    dropForm,
    formData,
    onAddCardSubmit,
    onChangeColumnId,
    onChangeDescription,
    onChangeTitle,
    onChangeWorkerId,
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
        onChangeWorkerId={onChangeWorkerId}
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
