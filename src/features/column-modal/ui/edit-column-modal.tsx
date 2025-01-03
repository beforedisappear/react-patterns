import { Modal } from '@/shared/ui/modal';

import { useEditColumnForm } from '../hooks/use-edit-column-form';
import { useColumnModalContext } from '../model/context';
import { ColumnForm } from './column-form';

type Props = {
  updateColumn?: (id: string, columnTitle: string, order: number) => void;
};

export const EditColumnModal = (props: Props) => {
  const { updateColumn } = props;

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
