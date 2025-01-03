import { Modal } from '@/shared/ui/modal';

import { useAddColumnForm } from '../hooks/use-add-column-form';
import { useColumnModalContext } from '../model/context';
import { ColumnForm } from './column-form';
import React from 'react';

type Props = {
  createColumn?: (columnTitle: string) => void;
};

export const AddColumnModal = (props: Props) => {
  const { createColumn } = props;

  const { isAddColumnModalOpen, setIsAddColumnModalOpen } = useColumnModalContext();

  const { columnTitle, dropForm, onSubmitCreateColumnForm, setColumnTitle } =
    useAddColumnForm({ createColumn });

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
