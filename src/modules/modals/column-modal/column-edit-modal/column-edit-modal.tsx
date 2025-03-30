import { ColumnEditForm } from './column-edit-form';
import { ColumnModalView } from '../components/column-modal-view';
import { ColumnModalProps } from '../models/types';
import { useEvent } from '@/interfaces/event-emmiter';
import { useColumnModal } from '../hooks/use-column-modal';

export const ColumnEditModal = ({ updateColumn }: Omit<ColumnModalProps, 'createColumn'>) => {
  const {
    isOpenModalEdit,
    closeColumnModal,
    columnTitle,
    setColumnTitle: onChangeTitle,
    editingColumn,
    openEditColumnModal,
  } = useColumnModal();
  useEvent('openEditColumnModal', openEditColumnModal);

  if (!isOpenModalEdit) {
    return null;
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editingColumn) {
      updateColumn({ id: editingColumn.id, title: columnTitle, order: editingColumn.order });
    }
    closeColumnModal();
  };

  return (
    <ColumnModalView title="Edit Column" onClose={closeColumnModal}>
      <ColumnEditForm
        onChangeTitle={onChangeTitle}
        title={columnTitle}
        onClose={closeColumnModal}
        onSubmit={onSubmit}
      />
    </ColumnModalView>
  );
};
