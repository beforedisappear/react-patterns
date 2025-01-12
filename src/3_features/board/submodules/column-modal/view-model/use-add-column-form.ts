import { TColumn } from '@/services/board';

import { useFormValues } from './use-form-values';

export const useAddColumnForm = ({
  createColumn,
}: {
  createColumn?: (columnTitle: string) => void;
}) => {
  const { dropForm, formValues, onChangeTitle } = useFormValues();

  const onSubmitCreateColumnForm = (values: Partial<TColumn>) => {
    createColumn?.(values.title ?? '');
    dropForm();
  };

  return {
    onSubmitCreateColumnForm,
    dropForm,
    formValues,
    onChangeTitle,
  };
};
