import { ColumnModalView } from '../components/column-modal-view';
import { ColumnModalProps } from '../models/types';
import { useColumnModalContext } from '../providers/use-column-modal-context';
import { ColumnAddForm } from './column-add-form';
import { useColumnAddForm } from './use-column-add-form';

export const ColumnAddModal = ({ createColumn }: Omit<ColumnModalProps, 'updateColumn'>) => {
  const {
    isOpenModalAdd,
    closeColumnModal,
    columnTitle,
    setColumnTitle: onChangeTitle,
  } = useColumnModalContext();

  const { onSubmit } = useColumnAddForm({ createColumn });

  if (!isOpenModalAdd) {
    return null;
  }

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
