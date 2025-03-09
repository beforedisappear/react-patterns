import { ColumnEditForm } from './column-edit-form';
import { ColumnModalView } from '../components/column-modal-view';
import { ColumnModalProps } from '../models/types';
import { useColumnModalContext } from '../providers/use-column-modal-context';
import { useColumnEditForm } from './use-column-edit-form';

export const ColumnEditModal = ({ updateColumn }: Omit<ColumnModalProps, 'createColumn'>) => {
  const {
    isOpenModalEdit,
    closeColumnModal,
    columnTitle,
    setColumnTitle: onChangeTitle,
  } = useColumnModalContext();

  const { onSubmit } = useColumnEditForm({ updateColumn });

  if (!isOpenModalEdit) {
    return null;
  }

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
