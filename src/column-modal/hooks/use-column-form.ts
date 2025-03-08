import { ColumnModalProps } from '../models/types';
import { useColumnModalContext } from '../providers/use-column-modal-context';

export const useColumnForm = ({ createColumn, updateColumn }: ColumnModalProps) => {
  const { closeColumnModal, columnTitle, editingColumn } = useColumnModalContext();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editingColumn) {
      updateColumn({ id: editingColumn.id, title: columnTitle, order: editingColumn.order });
    } else {
      createColumn(columnTitle);
    }

    closeColumnModal();
  };

  return { onSubmit };
};
