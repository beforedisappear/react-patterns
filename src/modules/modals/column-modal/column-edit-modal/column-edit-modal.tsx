import { ColumnEditForm } from './column-edit-form';
import { ColumnModalView } from '../components/column-modal-view';
import { ColumnModalProps } from '../models/types';
import { useColumnModal } from '../hooks/use-column-modal';
import { globalModalEvents } from '@/interfaces/global-modal-events';

export const ColumnEditModal = ({ updateColumn }: Omit<ColumnModalProps, 'createColumn'>) => {
  const {
    isOpenModalEdit,
    closeColumnModal,
    columnTitle,
    setColumnTitle: onChangeTitle,
    editingColumn,
    openEditColumnModal,
  } = useColumnModal();
  globalModalEvents.useEvent('openEditColumnModal', openEditColumnModal);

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
