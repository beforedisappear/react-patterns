import { useCards, useColumns } from '@/services/board';

import { Modal } from '@/shared/ui/modal';

import { cardModalStore } from '../model/card-modal.store';
import { CardForm } from '../ui/card-form';
import { useEditCardForm } from '../view-model/use-edit-card-form';

export const EditCardModal = () => {
  const { updateCard } = useCards({ shouldFetch: false });
  const { columns } = useColumns({ shouldFetch: false });

  const { editingCard, open, openChange } = cardModalStore.use.editModal();

  const {
    dropForm,
    formData,
    onChangeColumnId,
    onChangeDescription,
    onChangeTitle,
    onEditCardSubmit,
    onChangeWorkerId,
  } = useEditCardForm({
    editingCard,
    updateCard,
  });

  const formState = {
    ...editingCard,
    ...formData,
  };

  const handleOpenChange = (open: boolean) => {
    openChange(open);
    if (!open) dropForm();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onEditCardSubmit({ ...formState });
    handleOpenChange(false);
  };

  return (
    <Modal title={'Редактирование'} onOpenChange={handleOpenChange} open={open}>
      <CardForm
        formData={formState}
        onChangeColumn={onChangeColumnId}
        onChangeWorkerId={onChangeWorkerId}
        onChangeTitle={onChangeTitle}
        onChangeDescription={onChangeDescription}
        onSubmit={handleSubmit}
        onCancelClick={() => handleOpenChange(false)}
        submitText="Обновить"
        columns={columns}
        isEdit
      />
    </Modal>
  );
};
