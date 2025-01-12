import { useColumns } from '@/services/board';

import { Modal } from '@/shared/ui/modal';

import { columnModalStore } from '../model/column-modal.store';
import { ColumnForm } from '../ui/column-form';
import { useEditColumnForm } from '../view-model/use-edit-column-form';

export const EditColumnModal = () => {
  const { updateColumn } = useColumns({ shouldFetch: false });

  const { editingColumn, open, openChange } = columnModalStore.use.editModal();

  const { dropForm, onEditColumnFormSubmit, formValues, onChangeTitle } = useEditColumnForm({
    editingColumn,
    updateColumn,
  });

  const handleOpenChange = (open: boolean) => {
    if (!open) dropForm();
    openChange(open);
  };

  const formState = {
    ...editingColumn,
    ...formValues,
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onEditColumnFormSubmit(formState);
    handleOpenChange(false);
  };

  return (
    <Modal
      title={<h2 className="text-xl font-semibold">Update Column</h2>}
      onOpenChange={handleOpenChange}
      open={open}
    >
      <ColumnForm
        onChangeTitle={onChangeTitle}
        title={formState.title}
        onSubmit={handleSubmit}
        submitText="update"
        onCancelClick={() => openChange(false)}
      />
    </Modal>
  );
};
