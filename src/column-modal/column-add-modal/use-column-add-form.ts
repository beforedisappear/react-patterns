import { ColumnModalProps } from '../models/types';
import { useColumnModalContext } from '../providers/use-column-modal-context';

export const useColumnAddForm = ({ createColumn }: Omit<ColumnModalProps, 'updateColumn'>) => {
  const { closeColumnModal, columnTitle } = useColumnModalContext();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    createColumn(columnTitle);
    closeColumnModal();
  };

  return { onSubmit };
};
