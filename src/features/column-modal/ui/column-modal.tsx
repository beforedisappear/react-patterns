import { Modal } from '@/shared/ui/modal';

import { useColumnForm } from '../hooks/use-column-form';
import { useColumnModalContext } from '../model/context';
import { ColumnForm } from './column-form';

type Props = {
  createColumn?: (columnTitle: string) => void;
  updateColumn?: (id: string, columnTitle: string, order: number) => void;
};

export const ColumnModal = (props: Props) => {
  const { createColumn, updateColumn } = props;

  const { editingColumn, isColumnModalOpen, setEditingColumn, setIsColumnModalOpen } =
    useColumnModalContext();

  const { columnTitle, handleColumnModalSubmit, setColumnTitle } = useColumnForm({
    createColumn,
    updateColumn,
    editingColumn,
  });

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setColumnTitle('');
      setEditingColumn(null);
    }
    setIsColumnModalOpen(open);
  };

  const handleSubmit = () => {
    handleColumnModalSubmit(columnTitle);
    handleOpenChange(false);
  };

  return (
    <Modal
      title={
        <h2 className="text-xl font-semibold">{editingColumn ? 'Edit Column' : 'Add Column'}</h2>
      }
      onOpenChange={handleOpenChange}
      open={isColumnModalOpen}
    >
      <ColumnForm
        editingColumn={editingColumn}
        onChangeTitle={setColumnTitle}
        title={columnTitle}
        onSubmit={handleSubmit}
        onCancelClick={() => handleOpenChange(false)}
      />
    </Modal>
  );
};
