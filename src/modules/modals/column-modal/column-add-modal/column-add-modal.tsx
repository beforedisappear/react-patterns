import { ColumnModalView } from '../components/column-modal-view';
import { ColumnModalProps } from '../models/types';
import { ColumnAddForm } from './column-add-form';
import { useColumnModal } from '../hooks/use-column-modal';
import { globalModalEvents } from '@/interfaces/global-modal-events';

export const ColumnAddModal = ({ createColumn }: Omit<ColumnModalProps, 'updateColumn'>) => {
  const {
    openAddColumnModal,
    setColumnTitle: onChangeTitle,
    isOpenModalAdd,
    columnTitle,
    closeColumnModal,
  } = useColumnModal();
  globalModalEvents.useEvent('openAddColumnModal', openAddColumnModal);

  if (!isOpenModalAdd) {
    return null;
  }

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    console.log(columnTitle);
    e.preventDefault();
    createColumn(columnTitle);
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
