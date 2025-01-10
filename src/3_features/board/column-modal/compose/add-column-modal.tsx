import { useColumns } from '@/services/board';

import { Modal } from '@/shared/ui/modal';

import { columnModalStore } from '../model/column-modal.store';
import { ColumnForm } from '../ui/column-form';
import { useAddColumnForm } from '../view-model/use-add-column-form';
import React from 'react';

export const AddColumnModal = () => {
  const { createColumn } = useColumns({ shouldFetch: false });
  const { open, openChange } = columnModalStore.use.addModal();

  const { columnTitle, dropForm, onSubmitCreateColumnForm, setColumnTitle } = useAddColumnForm({
    createColumn,
  });

  const handleOpenChange = (open: boolean) => {
    if (!open) dropForm();
    openChange(open);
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
      open={open}
    >
      <ColumnForm
        onChangeTitle={setColumnTitle}
        title={columnTitle}
        onSubmit={handleSubmit}
        submitText="create"
        onCancelClick={() => handleOpenChange(false)}
      />
    </Modal>
  );
};
