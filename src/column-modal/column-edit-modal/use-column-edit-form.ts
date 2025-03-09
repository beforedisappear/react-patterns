import { ColumnModalProps } from '../models/types';
import { useColumnModalContext } from '../providers/use-column-modal-context';

export const useColumnEditForm = ({ updateColumn }: Omit<ColumnModalProps, 'createColumn'>) => {
  const { closeColumnModal, columnTitle, editingColumn } = useColumnModalContext();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editingColumn) {
      updateColumn({ id: editingColumn.id, title: columnTitle, order: editingColumn.order });
    }
    closeColumnModal();
  };

  return { onSubmit };
};
