import { useCards } from '@/services/board';

import { Modal } from '@/shared/ui/modal';

import { cardModalStore } from '../model/card-modal.store';
import { useAddCardForm } from '../model/use-add-card-form';
import { CardForm } from '../ui/card-form';

export const AddCardModal = () => {
  const { createCard } = useCards({ shouldFetch: false });

  const { activeColumnId, open, openChange } = cardModalStore.use.addModal();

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
    openChange(open);
    if (!open) dropForm();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onAddCardSubmit({ ...formData });
    handleOpenChange(false);
  };

  return (
    <Modal title="Создание" onOpenChange={handleOpenChange} open={open}>
      <CardForm
        formData={formData}
        onChangeWorkerId={onChangeWorkerId}
        onChangeColumn={onChangeColumnId}
        onChangeTitle={onChangeTitle}
        onChangeDescription={onChangeDescription}
        onSubmit={handleSubmit}
        onCancelClick={() => handleOpenChange(false)}
        submitText="Создать"
      />
    </Modal>
  );
};
