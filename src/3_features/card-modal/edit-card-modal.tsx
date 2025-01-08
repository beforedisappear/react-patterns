import { useCards, useColumns } from '@/services/board';

import { Modal } from '@/shared/ui/modal';

import { useCardModalContext } from './contexts/card-modal-context';
import { useEditCardForm } from './hooks/use-edit-card-form';
import { CardForm } from './ui/card-form';

export const EditCardModal = () => {
  const { updateCard } = useCards({ shouldFetch: false });
  const { columns } = useColumns({ shouldFetch: false });

  const { isEditCardModalOpen, setIsEditCardModalModalOpen, editingCard } = useCardModalContext();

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
    <Modal title={'Редактирование'} onOpenChange={handleOpenChange} open={isEditCardModalOpen}>
      <CardForm
        formData={formData}
        onChangeColumn={onChangeColumnId}
        onChangeWorkerId={onChangeWorkerId}
        onChangeTitle={onChangeTitle}
        onChangeDescription={onChangeDescription}
        onSubmit={handleSubmit}
        onCancelClick={() => setIsEditCardModalModalOpen(false)}
        submitText="Обновить"
        columns={columns}
        isEdit
      />
    </Modal>
  );
};
