import { TColumn } from '@/services/board';

import { useFormValues } from './use-form-values';

export const useEditColumnForm = ({
  editingColumn,
  updateColumn,
}: {
  editingColumn?: TColumn | null;
  updateColumn?: (id: string, columnTitle: string, order: number) => void;
}) => {
  const { dropForm, formValues, onChangeTitle } = useFormValues();

  const onEditColumnFormSubmit = (value: Partial<TColumn>) => {
    if (!editingColumn) return;
    updateColumn?.(editingColumn?.id, value.title ?? '', editingColumn?.order);
    dropForm();
  };

  return {
    dropForm,
    onEditColumnFormSubmit,
    formValues: {
      ...editingColumn,
      ...formValues,
    },
    onChangeTitle,
  };
};
