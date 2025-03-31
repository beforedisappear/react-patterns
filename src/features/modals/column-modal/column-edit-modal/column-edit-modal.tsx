import { ColumnEditForm } from './column-edit-form';
import { ColumnModalView } from '../components/column-modal-view';
import { useColumnModal } from '../hooks/use-column-modal';
import { globalModalEvents } from '@/interfaces/global-modal-events';
import { useColumns } from '@/services/column';

export const ColumnEditModal = () => {
  const {
    isOpenModalEdit,
    closeColumnModal,
    columnTitle,
    setColumnTitle: onChangeTitle,
    editingColumn,
    openEditColumnModal,
  } = useColumnModal();
  globalModalEvents.useEvent('openEditColumnModal', openEditColumnModal);
  const columns = useColumns({ shouldFetch: false });

  if (!isOpenModalEdit) {
    return null;
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editingColumn) {
      columns.updateColumn({ id: editingColumn.id, title: columnTitle, order: editingColumn.order });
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
