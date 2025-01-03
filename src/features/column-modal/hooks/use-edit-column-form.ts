import { TColumn } from '@/entities/board';

import { useFormValues } from './use-form-values';
import { useEffect } from 'react';

export const useEditColumnForm = ({
  editingColumn,
  updateColumn,
}: {
  editingColumn?: TColumn | null;
  updateColumn?: (id: string, columnTitle: string, order: number) => void;
}) => {
  const { columnTitle, dropForm, setColumnTitle } = useFormValues();

  useEffect(() => {
    if (editingColumn) setColumnTitle(editingColumn.title);
  }, [editingColumn]);

  const onEditColumnFormSubmit = ({ columnTitle }: { columnTitle: string }) => {
    if (!editingColumn) return;
    updateColumn?.(editingColumn?.id, columnTitle, editingColumn?.order);
    dropForm();
  };

  return {
    dropForm,
    columnTitle,
    onEditColumnFormSubmit,
    setColumnTitle,
  };
};
