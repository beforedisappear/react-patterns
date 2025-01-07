import { useColumns } from '@/services/board';

import { Modal } from '@/shared/ui/modal';

import { useColumnModalContext } from './contexts/column-modal-context';
import { useAddColumnForm } from './hooks/use-add-column-form';
import { ColumnForm } from './ui/column-form';
import React from 'react';

export const AddColumnModal = () => {
  const { createColumn } = useColumns({ shouldFetch: false });

  const { isAddColumnModalOpen, setIsAddColumnModalOpen } = useColumnModalContext();

  const { columnTitle, dropForm, onSubmitCreateColumnForm, setColumnTitle } = useAddColumnForm({
    createColumn,
  });

  const handleOpenChange = (open: boolean) => {
    if (!open) dropForm();
    setIsAddColumnModalOpen(open);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmitCreateColumnForm({ columnTitle });
    handleOpenChange(false);
  };

  return (
    <Modal
      title={<h2 className="text-xl font-semibold">Add Column</h2>}
      onOpenChange={handleOpenChange}
      open={isAddColumnModalOpen}
    >
      <ColumnForm
        onChangeTitle={setColumnTitle}
        title={columnTitle}
        onSubmit={handleSubmit}
        submitText="create"
        onCancelClick={() => setIsAddColumnModalOpen(false)}
      />
    </Modal>
  );
};
