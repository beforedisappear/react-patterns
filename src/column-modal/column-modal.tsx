import { ColumnEditForm } from './components/column-edit-form';
import { ColumnModalView } from './components/column-modal-view';
import { useColumnForm } from './hooks/use-column-form';
import { ColumnModalProps } from './models/types';
import { useColumnModalContext } from './providers/use-column-modal-context';

export const ColumnModal = ({ updateColumn, createColumn }: ColumnModalProps) => {
  const {
    isColumnModalOpen,
    closeColumnModal,
    columnTitle,
    setColumnTitle: onChangeTitle,
    isEdit,
  } = useColumnModalContext();

  const { onSubmit } = useColumnForm({ updateColumn, createColumn });

  if (!isColumnModalOpen) {
    return null;
  }

  return (
    <ColumnModalView isEdit={isEdit} onClose={closeColumnModal}>
      <ColumnEditForm
        isEdit={isEdit}
        onChangeTitle={onChangeTitle}
        title={columnTitle}
        onClose={closeColumnModal}
        onSubmit={onSubmit}
      />
    </ColumnModalView>
  );
};
