import { ColumnModalView } from '../components/column-modal-view';
import { ColumnAddForm } from './column-add-form';
import { useColumnModal } from '../hooks/use-column-modal';
import { globalModalEvents } from '@/kernel/global-modal-events';
import { useColumns } from '@/services/useColumns';

export const ColumnAddModal = () => {
  const {
    openAddColumnModal,
    setColumnTitle: onChangeTitle,
    isOpenModalAdd,
    columnTitle,
    closeColumnModal,
  } = useColumnModal();
  globalModalEvents.useEvent('openAddColumnModal', openAddColumnModal);
  const columns = useColumns({ shouldFetch: false });

  if (!isOpenModalAdd) {
    return null;
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    console.log(columnTitle);
    e.preventDefault();
    columns.createColumn(columnTitle);
    closeColumnModal();
  };

  return (
    <ColumnModalView title="Create Column" onClose={closeColumnModal}>
      <ColumnAddForm
        onChangeTitle={onChangeTitle}
        title={columnTitle}
        onClose={closeColumnModal}
        onSubmit={onSubmit}
      />
    </ColumnModalView>
  );
};
