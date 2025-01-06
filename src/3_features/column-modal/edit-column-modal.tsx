import { useColumns } from '@/services/board';

import { Modal } from '@/shared/ui/modal';

import { useColumnModalContext } from './contexts/column-modal-context';
import { useEditColumnForm } from './hooks/use-edit-column-form';
import { ColumnForm } from './ui/column-form';

export const EditColumnModal = () => {
  const { updateColumn } = useColumns({ shouldFetch: false });

  const { editingColumn, isEditColumnModalOpen, setIsEditColumnModalOpen } =
    useColumnModalContext();

  const { columnTitle, dropForm, onEditColumnFormSubmit, setColumnTitle } =
    useEditColumnForm({
      editingColumn,
      updateColumn,
    });

  const handleOpenChange = (open: boolean) => {
    if (!open) dropForm();
    setIsEditColumnModalOpen(open);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onEditColumnFormSubmit({
      columnTitle,
    });
    handleOpenChange(false);
  };

  return (
    <Modal
      title={<h2 className="text-xl font-semibold">Update Column</h2>}
      onOpenChange={handleOpenChange}
      open={isEditColumnModalOpen}
    >
      <ColumnForm
        onChangeTitle={setColumnTitle}
        title={columnTitle}
        onSubmit={handleSubmit}
        submitText="update"
        onCancelClick={() => setIsEditColumnModalOpen(false)}
      />
    </Modal>
  );
};
